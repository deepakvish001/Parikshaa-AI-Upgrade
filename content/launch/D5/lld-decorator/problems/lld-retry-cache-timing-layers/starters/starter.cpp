#include <bits/stdc++.h>
using namespace std;

struct Service {
    virtual ~Service() = default;
    virtual long long call(const string& key) = 0;
};

class Clock {
    long long time = 0;

public:
    long long now() const { return time; }
    void sleep(long long ms) { time += ms; }
};

class Counts {
    map<string, long long> numbers;

public:
    void add(const string& name, long long amount) { numbers[name] += amount; }
    long long get(const string& name) { return numbers[name]; }
};

class Retry : public Service {
public:
    Retry(shared_ptr<Service> inner, int tries, long long wait, Clock& clock, Counts& counts) {} // TODO
    long long call(const string& key) override { return 0; }
};

class Cache : public Service {
public:
    Cache(shared_ptr<Service> inner, long long life, Clock& clock, Counts& counts) {}
    long long call(const string& key) override { return 0; }
};

class Timing : public Service {
public:
    Timing(shared_ptr<Service> inner, Clock& clock, Counts& counts) {}
    long long call(const string& key) override { return 0; }
};

class Client : public Service {
public:
    Client(shared_ptr<Service> service, int tries, long long wait, long long life, Clock& clock, Counts& counts) {}
    long long call(const string& key) override { return 0; }
};

// ---- The program around your classes. ----
struct Remote : Service {
    Clock& clock;
    map<string, long long> values;
    long long slow = 0;
    int failing = 0, visits = 0;

    explicit Remote(Clock& clock) : clock(clock) {}

    long long call(const string& key) override {
        visits++;
        clock.sleep(slow);
        if (failing > 0) {
            failing--;
            return -1;
        }
        auto it = values.find(key);
        return it == values.end() ? -1 : it->second;
    }
};

int main() {
    int q, tries;
    long long n, wait, life;
    cin >> q;
    Clock clock;
    auto remote = make_shared<Remote>(clock);
    map<string, shared_ptr<Service>> made;
    map<string, shared_ptr<Counts>> countsOf;
    while (q--) {
        string name, x, y;
        cin >> name;
        if (name == "set") { cin >> x >> n; remote->values[x] = n; }
        else if (name == "slow") cin >> remote->slow;
        else if (name == "fail") cin >> remote->failing;
        else if (name == "pass") { cin >> n; clock.sleep(n); }
        else if (name == "client" || name == "stack") {
            cin >> x;
            if (name == "stack") cin >> y;
            cin >> tries >> wait >> life;
            made.erase(x);
            countsOf[x] = make_shared<Counts>();
            Counts& counts = *countsOf[x];
            shared_ptr<Service> service = remote;
            if (name == "client") service = make_shared<Client>(service, tries, wait, life, clock, counts);
            for (char letter : y) {
                if (letter == 'r') service = make_shared<Retry>(service, tries, wait, clock, counts);
                else if (letter == 'c') service = make_shared<Cache>(service, life, clock, counts);
                else service = make_shared<Timing>(service, clock, counts);
            }
            made[x] = service;
        } else if (name == "ask") { cin >> x >> y; cout << made[x]->call(y) << "\n"; }
        else if (name == "counts") {
            cin >> x;
            for (string each : {"calls", "hits", "misses", "stale", "retries", "gaveup"}) cout << countsOf[x]->get(each) << " ";
            cout << countsOf[x]->get("ms") << "\n";
        } else cout << remote->visits << "\n";
    }
}
