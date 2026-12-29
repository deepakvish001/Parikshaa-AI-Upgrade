#include <bits/stdc++.h>
using namespace std;

struct Meter {
    virtual ~Meter() = default;
    virtual bool tryTake(long long now) = 0;
};

struct Rule {
    virtual ~Rule() = default;
    virtual unique_ptr<Meter> newMeter() const = 0;
};

class FixedWindow : public Rule {
    int limit;
    long long length;

    struct Counter : Meter {
        int limit, used = 0;
        long long length, window = 0;
        Counter(int limit, long long length) : limit(limit), length(length) {}
        bool tryTake(long long now) override {
            if (now / length != window) window = now / length, used = 0;
            if (used == limit) return false;
            used++;
            return true;
        }
    };

public:
    FixedWindow(int limit, long long length) : limit(limit), length(length) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Counter>(limit, length); }
};

class SlidingLog : public Rule {
    int limit;
    long long length;

    struct Log : Meter {
        size_t limit;
        long long length;
        deque<long long> times;
        Log(int limit, long long length) : limit(limit), length(length) {}
        bool tryTake(long long now) override {
            while (!times.empty() && times.front() <= now - length) times.pop_front();
            if (times.size() >= limit) return false;
            times.push_back(now);
            return true;
        }
    };

public:
    SlidingLog(int limit, long long length) : limit(limit), length(length) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Log>(limit, length); }
};

class TokenBucket : public Rule {
    long long size, every;

    struct Bucket : Meter {
        long long size, every, tokens, last = 0;
        Bucket(long long size, long long every) : size(size), every(every), tokens(size) {}
        bool tryTake(long long now) override {
            tokens = min(size, tokens + now / every - last / every);
            last = now;
            if (tokens == 0) return false;
            tokens--;
            return true;
        }
    };

public:
    TokenBucket(int size, long long every) : size(size), every(every) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Bucket>(size, every); }
};

class RateLimiter {
    shared_ptr<Rule> defaultRule;
    unordered_map<string, shared_ptr<Rule>> own;
    unordered_map<string, unique_ptr<Meter>> meters;
    unordered_map<string, int> refused;

public:
    explicit RateLimiter(shared_ptr<Rule> defaultRule) : defaultRule(move(defaultRule)) {}
    bool allow(const string& client, long long now) {
        unique_ptr<Meter>& meter = meters[client];
        if (!meter) meter = own.count(client) ? own[client]->newMeter() : defaultRule->newMeter();
        bool ok = meter->tryTake(now);
        if (!ok) refused[client]++;
        return ok;
    }
    void setRule(const string& client, shared_ptr<Rule> rule) {
        own[client] = move(rule);
        meters.erase(client);
    }
    bool clearRule(const string& client) {
        if (!own.erase(client)) return false;
        meters.erase(client);
        return true;
    }
    int denied(const string& client) const {
        auto it = refused.find(client);
        return it == refused.end() ? 0 : it->second;
    }
};

// ---- The program around your classes. ----
class Pause : public Rule {
    long long gap;

    struct Rest : Meter {
        long long gap, free = 0;
        explicit Rest(long long gap) : gap(gap) {}
        bool tryTake(long long now) override {
            if (now < free) return false;
            free = now + gap;
            return true;
        }
    };

public:
    explicit Pause(long long gap) : gap(gap) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Rest>(gap); }
};

int main() {
    int q;
    cin >> q;
    shared_ptr<Rule> usual = make_shared<FixedWindow>(2, 10);
    RateLimiter a(usual), b(usual);
    RateLimiter* limiter = &a;
    map<string, shared_ptr<Rule>> rules;
    while (q--) {
        string name, who, rule;
        long long x, y;
        cin >> name >> who;
        if (name == "fixed") { cin >> x >> y; rules[who] = make_shared<FixedWindow>(x, y); }
        else if (name == "sliding") { cin >> x >> y; rules[who] = make_shared<SlidingLog>(x, y); }
        else if (name == "bucket") { cin >> x >> y; rules[who] = make_shared<TokenBucket>(x, y); }
        else if (name == "pause") { cin >> x; rules[who] = make_shared<Pause>(x); }
        else if (name == "use") limiter = who == "a" ? &a : &b;
        else if (name == "set") { cin >> rule; limiter->setRule(who, rules[rule]); }
        else if (name == "clear") cout << (limiter->clearRule(who) ? "yes\n" : "no\n");
        else if (name == "ask") { cin >> x; cout << (limiter->allow(who, x) ? "yes\n" : "no\n"); }
        else cout << limiter->denied(who) << "\n";
    }
}
