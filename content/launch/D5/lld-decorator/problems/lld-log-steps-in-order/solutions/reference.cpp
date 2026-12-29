#include <bits/stdc++.h>
using namespace std;

struct Log {
    virtual ~Log() = default;
    virtual void write(const string& text) = 0;
};

using Step = function<shared_ptr<Log>(shared_ptr<Log>)>;

class Tagged : public Log {
    shared_ptr<Log> next;
    string tag;

public:
    Tagged(shared_ptr<Log> next, string tag) : next(move(next)), tag(move(tag)) {}
    void write(const string& text) override { next->write(tag + ":" + text); }
};

class Numbered : public Log {
    shared_ptr<Log> next;
    int number = 0;

public:
    explicit Numbered(shared_ptr<Log> next) : next(move(next)) {}
    void write(const string& text) override {
        number++;
        next->write(to_string(number) + "." + text);
    }
};

class Short : public Log {
    shared_ptr<Log> next;
    int limit;

public:
    Short(shared_ptr<Log> next, int limit) : next(move(next)), limit(limit) {}
    void write(const string& text) override { next->write(text.substr(0, limit)); }
};

class Skipping : public Log {
    shared_ptr<Log> next;
    string word;

public:
    Skipping(shared_ptr<Log> next, string word) : next(move(next)), word(move(word)) {}
    void write(const string& text) override {
        if (text.find(word) == string::npos) next->write(text);
    }
};

class LogPlan {
    vector<Step> steps;

public:
    void add(Step step) { steps.push_back(move(step)); }
    shared_ptr<Log> build(shared_ptr<Log> screen) const {
        shared_ptr<Log> log = move(screen);
        for (auto it = steps.rbegin(); it != steps.rend(); ++it) log = (*it)(log);
        return log;
    }
};

// ---- The program around your classes. ----
struct Screen : Log {
    vector<string> texts;
    void write(const string& text) override { texts.push_back(text); }
};

struct Twice : Log {
    shared_ptr<Log> next;
    explicit Twice(shared_ptr<Log> next) : next(move(next)) {}
    void write(const string& text) override {
        next->write(text);
        next->write(text);
    }
};

int main() {
    int q, n;
    cin >> q;
    LogPlan plan;
    map<string, shared_ptr<Log>> logs;
    map<string, shared_ptr<Screen>> screens;
    while (q--) {
        string name, x, text;
        cin >> name;
        if (name == "tag") { cin >> x; plan.add([x](shared_ptr<Log> next) { return make_shared<Tagged>(next, x); }); }
        else if (name == "number") plan.add([](shared_ptr<Log> next) { return make_shared<Numbered>(next); });
        else if (name == "short") { cin >> n; plan.add([n](shared_ptr<Log> next) { return make_shared<Short>(next, n); }); }
        else if (name == "skip") { cin >> x; plan.add([x](shared_ptr<Log> next) { return make_shared<Skipping>(next, x); }); }
        else if (name == "twice") plan.add([](shared_ptr<Log> next) { return make_shared<Twice>(next); });
        else if (name == "clear") plan = LogPlan();
        else if (name == "build") { cin >> x; screens[x] = make_shared<Screen>(); logs[x] = plan.build(screens[x]); }
        else {
            cin >> x >> text;
            auto& texts = screens[x]->texts;
            texts.clear();
            logs[x]->write(text);
            for (size_t i = 0; i < texts.size(); i++) cout << (i ? " | " : "") << texts[i];
            cout << (texts.empty() ? "-\n" : "\n");
        }
    }
}
