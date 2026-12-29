#include <bits/stdc++.h>
using namespace std;

struct Job {
    virtual ~Job() = default;
    virtual bool run(long long now) = 0;
};

class Scheduler {
public:
    bool add(const string& name, int priority, long long start, long long every, shared_ptr<Job> job) { return false; } // TODO
    bool runAfter(const string& name, const string& other) { return false; }
    bool cancel(const string& name) { return false; }
    vector<string> runDue(long long now) { return {}; }
};

// ---- The program around your class. ----
using Log = map<string, vector<long long>>;

class NotingJob : public Job {
    string name, kind;
    Scheduler& scheduler;
    Log& log;
    int runs = 0;

public:
    NotingJob(string name, string kind, Scheduler& scheduler, Log& log)
        : name(name), kind(kind), scheduler(scheduler), log(log) {}
    bool run(long long now) override {
        log[name].push_back(now);
        runs++;
        string extra = name + "-x";
        if (kind == "adds") scheduler.add(extra, 5, now, 0, make_shared<NotingJob>(extra, "ok", scheduler, log));
        return kind != "bad" && (kind != "second" || runs > 1);
    }
};

template <class T>
void print(const vector<T>& items) {
    if (items.empty()) cout << "-";
    for (size_t i = 0; i < items.size(); i++) cout << (i ? " " : "") << items[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto scheduler = make_unique<Scheduler>();
    Log log;
    while (q--) {
        string command, name, other;
        long long priority, start, every;
        cin >> command;
        if (command == "new") {
            scheduler = make_unique<Scheduler>();
            log.clear();
            continue;
        }
        cin >> name;
        if (command == "add") {
            cin >> priority >> start >> every >> other;
            auto job = make_shared<NotingJob>(name, other, *scheduler, log);
            cout << (scheduler->add(name, priority, start, every, job) ? "yes\n" : "no\n");
        } else if (command == "after") {
            cin >> other;
            cout << (scheduler->runAfter(name, other) ? "yes\n" : "no\n");
        } else if (command == "cancel") cout << (scheduler->cancel(name) ? "yes\n" : "no\n");
        else if (command == "run") print(scheduler->runDue(stoll(name)));
        else print(log[name]);
    }
}
