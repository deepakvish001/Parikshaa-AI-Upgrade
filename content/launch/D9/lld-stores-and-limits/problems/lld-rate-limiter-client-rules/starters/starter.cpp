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

struct Closed : Meter {
    bool tryTake(long long now) override { return false; }
};

class FixedWindow : public Rule {
public:
    FixedWindow(int limit, long long length) {} // TODO
    unique_ptr<Meter> newMeter() const override { return make_unique<Closed>(); }
};

class SlidingLog : public Rule {
public:
    SlidingLog(int limit, long long length) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Closed>(); }
};

class TokenBucket : public Rule {
public:
    TokenBucket(int size, long long every) {}
    unique_ptr<Meter> newMeter() const override { return make_unique<Closed>(); }
};

class RateLimiter {
public:
    explicit RateLimiter(shared_ptr<Rule> defaultRule) {}
    bool allow(const string& client, long long now) { return false; }
    void setRule(const string& client, shared_ptr<Rule> rule) {}
    bool clearRule(const string& client) { return false; }
    int denied(const string& client) const { return 0; }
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
