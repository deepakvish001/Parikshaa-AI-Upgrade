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
    shared_ptr<Service> inner;
    int tries;
    long long wait;
    Clock& clock;
    Counts& counts;

public:
    Retry(shared_ptr<Service> inner, int tries, long long wait, Clock& clock, Counts& counts)
        : inner(move(inner)), tries(tries), wait(wait), clock(clock), counts(counts) {}

    long long call(const string& key) override {
        for (int number = 0; number < tries; number++) {
            if (number > 0) {
                clock.sleep(wait);
                counts.add("retries", 1);
            }
            long long answer = inner->call(key);
            if (answer != -1) return answer;
        }
        counts.add("gaveup", 1);
        return -1;
    }
};

class Cache : public Service {
    struct Kept {
        long long answer, arrived;
    };
    shared_ptr<Service> inner;
    long long life;
    Clock& clock;
    Counts& counts;
    map<string, Kept> kept;

public:
    Cache(shared_ptr<Service> inner, long long life, Clock& clock, Counts& counts)
        : inner(move(inner)), life(life), clock(clock), counts(counts) {}

    long long call(const string& key) override {
        auto old = kept.find(key);
        if (old != kept.end() && clock.now() - old->second.arrived < life) {
            counts.add("hits", 1);
            return old->second.answer;
        }
        counts.add("misses", 1);
        long long answer = inner->call(key);
        if (answer != -1) {
            kept[key] = {answer, clock.now()};
            return answer;
        }
        if (old == kept.end()) return -1;
        counts.add("stale", 1);
        return old->second.answer;
    }
};

class Timing : public Service {
    shared_ptr<Service> inner;
    Clock& clock;
    Counts& counts;

public:
    Timing(shared_ptr<Service> inner, Clock& clock, Counts& counts)
        : inner(move(inner)), clock(clock), counts(counts) {}

    long long call(const string& key) override {
        long long start = clock.now();
        long long answer = inner->call(key);
        counts.add("calls", 1);
        counts.add("ms", clock.now() - start);
        return answer;
    }
};

class Client : public Service {
    shared_ptr<Service> outermost;

public:
    Client(shared_ptr<Service> service, int tries, long long wait, long long life, Clock& clock, Counts& counts) {
        auto retry = make_shared<Retry>(move(service), tries, wait, clock, counts);
        auto cache = make_shared<Cache>(retry, life, clock, counts);
        outermost = make_shared<Timing>(cache, clock, counts);
    }

    long long call(const string& key) override { return outermost->call(key); }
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
