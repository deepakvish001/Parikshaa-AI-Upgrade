#include <bits/stdc++.h>
using namespace std;

struct Handler {
    virtual ~Handler() = default;
    virtual bool handle(const string& event) = 0;
};

struct Report {
    int called, failed;
    bool stopped;
};

class EventBus {
    struct Sub {
        int id, priority;
        shared_ptr<Handler> handler;
    };
    vector<Sub> subs;
    vector<int> failed_;
    int lastId = 0;

public:
    int subscribe(shared_ptr<Handler> handler, int priority) {
        subs.push_back({++lastId, priority, move(handler)});
        stable_sort(subs.begin(), subs.end(), [](const Sub& a, const Sub& b) { return a.priority > b.priority; });
        return lastId;
    }
    bool cancel(int id) {
        auto at = find_if(subs.begin(), subs.end(), [id](const Sub& s) { return s.id == id; });
        if (at == subs.end()) return false;
        subs.erase(at);
        return true;
    }
    Report publish(const string& event) {
        int called = 0, failed = 0;
        for (const Sub& s : subs) {
            called++;
            try {
                if (s.handler->handle(event)) return {called, failed, true};
            } catch (...) {
                failed++;
                failed_.push_back(s.id);
            }
        }
        return {called, failed, false};
    }
    vector<int> failures() const { return failed_; }
};

// ---- The program around your classes. ----
struct Log : Handler {
    string name, word;
    Log(string name, string word) : name(move(name)), word(move(word)) {}
    bool handle(const string&) override {
        cout << name << "\n";
        return false;
    }
};

struct Stop : Log {
    using Log::Log;
    bool handle(const string& event) override {
        Log::handle(event);
        return event == word;
    }
};

struct Break : Log {
    using Log::Log;
    bool handle(const string& event) override {
        Log::handle(event);
        if (event == word) throw runtime_error("broken");
        return false;
    }
};

int main() {
    int q;
    cin >> q;
    auto bus = make_unique<EventBus>();
    shared_ptr<Handler> handler;
    while (q--) {
        string cmd, name, word;
        int n;
        cin >> cmd;
        if (cmd == "new") bus = make_unique<EventBus>();
        else if (cmd == "log" || cmd == "stop" || cmd == "break") {
            cin >> name >> n;
            if (cmd != "log") cin >> word;
            if (cmd == "log") handler = make_shared<Log>(name, word);
            else if (cmd == "stop") handler = make_shared<Stop>(name, word);
            else handler = make_shared<Break>(name, word);
            cout << bus->subscribe(handler, n) << "\n";
        } else if (cmd == "again") {
            cin >> n;
            cout << bus->subscribe(handler, n) << "\n";
        } else if (cmd == "cancel") {
            cin >> n;
            cout << (bus->cancel(n) ? "ok" : "no") << "\n";
        } else if (cmd == "emit") {
            cin >> word;
            Report r = bus->publish(word);
            cout << r.called << " " << r.failed << " " << (r.stopped ? "yes" : "no") << "\n";
        } else {
            auto got = bus->failures();
            if (got.empty()) cout << "-";
            for (size_t i = 0; i < got.size(); i++) cout << (i ? " " : "") << got[i];
            cout << "\n";
        }
    }
}
