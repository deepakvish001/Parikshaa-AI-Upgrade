#include <bits/stdc++.h>
using namespace std;

struct Page {
    vector<string> lines;
    void add(const string& line) { lines.push_back(line); }
};

class LogHandler {
public:
    virtual ~LogHandler() = default;
    shared_ptr<LogHandler> setNext(shared_ptr<LogHandler> next) { return next; } // TODO
    int log(int level, const string& area, const string& text) { return 0; }

protected:
    virtual bool accepts(int level, const string& area) = 0;
    virtual void write(const string& area, const string& text) = 0;
    virtual bool stops() const { return false; }
};

class AreaLogger : public LogHandler {
public:
    AreaLogger(string area, int level, shared_ptr<Page> page, bool last) {}
    void setLevel(int level) {}

protected:
    bool accepts(int level, const string& area) override { return false; }
    void write(const string& area, const string& text) override {}
    bool stops() const override { return false; }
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
