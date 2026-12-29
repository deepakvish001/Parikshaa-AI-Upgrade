#include <bits/stdc++.h>
using namespace std;

struct Page {
    vector<string> lines;
    void add(const string& line) { lines.push_back(line); }
};

class LogHandler {
    shared_ptr<LogHandler> next;

public:
    virtual ~LogHandler() = default;
    shared_ptr<LogHandler> setNext(shared_ptr<LogHandler> after) {
        next = after;
        return after;
    }
    int log(int level, const string& area, const string& text) {
        bool taken = accepts(level, area);
        if (taken) write(area, text);
        if (!next || (taken && stops())) return taken;
        return taken + next->log(level, area, text);
    }

protected:
    virtual bool accepts(int level, const string& area) = 0;
    virtual void write(const string& area, const string& text) = 0;
    virtual bool stops() const { return false; }
};

class AreaLogger : public LogHandler {
    string own;
    int least;
    shared_ptr<Page> page;
    bool last;

public:
    AreaLogger(string area, int level, shared_ptr<Page> page, bool last)
        : own(move(area)), least(level), page(move(page)), last(last) {}
    void setLevel(int level) { least = level; }

protected:
    bool accepts(int level, const string& area) override {
        bool fits = own == "all" || area == own || area.rfind(own + "-", 0) == 0;
        return fits && level >= least;
    }
    void write(const string& area, const string& text) override { page->add(area + ": " + text); }
    bool stops() const override { return last; }
};

// ---- The program around your classes. ----
class EveryNth : public LogHandler {
    int n, seen = 0;
    shared_ptr<Page> page;

public:
    EveryNth(int n, shared_ptr<Page> page) : n(n), page(move(page)) {}

protected:
    bool accepts(int, const string&) override { return ++seen % n == 0; }
    void write(const string& area, const string&) override { page->add("no " + to_string(seen) + " " + area); }
};

int main() {
    string row;
    getline(cin, row);
    int q = stoi(row);
    map<string, shared_ptr<LogHandler>> handlers;
    map<string, shared_ptr<Page>> pages;
    auto pageOf = [&](const string& name) {
        auto& p = pages[name];
        if (!p) p = make_shared<Page>();
        return p;
    };
    while (q--) {
        getline(cin, row);
        istringstream in(row);
        string word, name, x, page, end;
        int k;
        in >> word >> name;
        if (word == "area") {
            in >> x >> k >> page >> end;
            handlers[name] = make_shared<AreaLogger>(x, k, pageOf(page), end == "stop");
        } else if (word == "every") {
            in >> k >> page;
            handlers[name] = make_shared<EveryNth>(k, pageOf(page));
        } else if (word == "chain") {
            auto at = handlers[name];
            while (in >> x) at = at->setNext(handlers[x]);
        } else if (word == "level") {
            in >> k;
            dynamic_pointer_cast<AreaLogger>(handlers[name])->setLevel(k);
        } else if (word == "log") {
            in >> k >> x >> ws;
            getline(in, end);
            cout << handlers[name]->log(k, x, end) << "\n";
        } else {
            auto& got = pageOf(name)->lines;
            if (got.empty()) cout << "-";
            for (size_t i = 0; i < got.size(); i++) cout << (i ? " | " : "") << got[i];
            cout << "\n";
            got.clear();
        }
    }
}
