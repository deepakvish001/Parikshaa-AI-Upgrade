#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual long long now() const = 0;
};

struct StepRule {
    virtual ~StepRule() = default;
    virtual long long step(long long price) const = 0;
};

struct Watcher {
    virtual ~Watcher() = default;
    virtual void outbid(const string& item, const string& name, long long price) = 0;
    virtual void sold(const string& item, const string& name, long long price) = 0;
    virtual void unsold(const string& item) = 0;
};

class AuctionHouse {
public:
    AuctionHouse(shared_ptr<Clock> clock, shared_ptr<Watcher> watcher, long long extra) {} // TODO
    bool open(const string& item, long long start, long long reserve, long long minutes, shared_ptr<StepRule> rule) { return false; }
    long long next(const string& item) { return 0; }
    long long price(const string& item) { return 0; }
    string leader(const string& item) { return ""; }
    long long ends(const string& item) { return 0; }
    string bid(const string& item, const string& name, long long amount) { return ""; }
    string autoBid(const string& item, const string& name, long long limit) { return ""; }
    bool stop(const string& item, const string& name) { return false; }
    int closeEnded() { return 0; }
};

// ---- The program around your classes. ----
struct HandClock : Clock {
    long long time = 0;
    long long now() const override { return time; }
};

struct FlatStep : StepRule {
    long long x;
    explicit FlatStep(long long x) : x(x) {}
    long long step(long long) const override { return x; }
};

struct PercentStep : StepRule {
    long long x;
    explicit PercentStep(long long x) : x(x) {}
    long long step(long long price) const override { return max(1LL, price * x / 100); }
};

struct Printer : Watcher {
    void outbid(const string& item, const string& name, long long price) override {
        cout << "outbid " << item << " " << name << " " << price << "\n";
    }

    void sold(const string& item, const string& name, long long price) override {
        cout << "sold " << item << " " << name << " " << price << "\n";
    }

    void unsold(const string& item) override { cout << "unsold " << item << "\n"; }
};

int main() {
    long long q, extra;
    cin >> q >> extra;
    auto clock = make_shared<HandClock>();
    AuctionHouse house(clock, make_shared<Printer>(), extra);
    while (q--) {
        string name, item, who;
        long long x, reserve, minutes;
        cin >> name;
        if (name == "time") {
            cin >> clock->time;
            continue;
        }
        string answer;
        if (name == "close") answer = to_string(house.closeEnded());
        else {
            cin >> item;
            if (name == "open") {
                long long start;
                cin >> start >> reserve >> minutes >> who >> x;
                shared_ptr<StepRule> rule;
                if (who == "flat") rule = make_shared<FlatStep>(x);
                else rule = make_shared<PercentStep>(x);
                answer = house.open(item, start, reserve, minutes, rule) ? "ok" : "no";
            } else if (name == "bid") { cin >> who >> x; answer = house.bid(item, who, x); }
            else if (name == "auto") { cin >> who >> x; answer = house.autoBid(item, who, x); }
            else if (name == "stop") { cin >> who; answer = house.stop(item, who) ? "ok" : "no"; }
            else if (name == "next") answer = to_string(house.next(item));
            else if (name == "price") answer = to_string(house.price(item));
            else if (name == "leader") answer = house.leader(item);
            else answer = to_string(house.ends(item));
        }
        cout << answer << "\n";
    }
}
