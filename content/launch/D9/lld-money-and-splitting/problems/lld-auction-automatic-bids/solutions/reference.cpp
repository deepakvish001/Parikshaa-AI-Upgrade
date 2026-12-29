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

class Auction {
    long long start, reserve;
    shared_ptr<StepRule> rule;
    vector<pair<string, long long>> limits;

    auto placeOf(const string& name) {
        return find_if(limits.begin(), limits.end(), [&](const auto& l) { return l.first == name; });
    }
    void answer() {
        for (bool again = true; again;) {
            long long need = next();
            again = false;
            for (const auto& [name, limit] : limits) {
                if (name == leader || limit < need) continue;
                price = need;
                leader = name;
                again = true;
                break;
            }
        }
    }

public:
    string item;
    long long end, price = 0;
    string leader = "-";
    bool isOpen = true;

    Auction(string item, long long start, long long reserve, long long end, shared_ptr<StepRule> rule)
        : start(start), reserve(reserve), rule(move(rule)), item(move(item)), end(end) {}
    long long next() const { return price == 0 ? start : price + rule->step(price); }
    string bid(const string& name, long long amount) {
        if (name == leader) return "leading";
        if (amount < next()) return "low";
        price = amount;
        leader = name;
        answer();
        return "ok";
    }
    string autoBid(const string& name, long long limit) {
        if (limit < next()) return "low";
        auto it = placeOf(name);
        if (it == limits.end()) limits.emplace_back(name, limit);
        else it->second = limit;
        answer();
        return "ok";
    }
    bool stop(const string& name) {
        auto it = placeOf(name);
        if (it == limits.end()) return false;
        limits.erase(it);
        return true;
    }
    bool isSold() const { return price >= reserve; }
};

class AuctionHouse {
    shared_ptr<Clock> clock;
    shared_ptr<Watcher> watcher;
    long long extra;
    vector<shared_ptr<Auction>> auctions;

    shared_ptr<Auction> get(const string& item) const {
        for (const auto& a : auctions)
            if (a->item == item) return a;
        return nullptr;
    }
    string run(const string& item, const function<string(Auction&)>& act) {
        long long now = clock->now();
        auto auction = get(item);
        if (!auction) return "unknown";
        if (now >= auction->end) return "closed";
        string before = auction->leader;
        string word = act(*auction);
        if (word == "ok") {
            if (before != "-" && before != auction->leader) watcher->outbid(item, before, auction->price);
            auction->end = max(auction->end, now + extra);
        }
        return word;
    }

public:
    AuctionHouse(shared_ptr<Clock> clock, shared_ptr<Watcher> watcher, long long extra)
        : clock(move(clock)), watcher(move(watcher)), extra(extra) {}
    bool open(const string& item, long long start, long long reserve, long long minutes, shared_ptr<StepRule> rule) {
        if (get(item)) return false;
        auctions.push_back(make_shared<Auction>(item, start, reserve, clock->now() + minutes, rule));
        return true;
    }
    long long next(const string& item) { return get(item) ? get(item)->next() : 0; }
    long long price(const string& item) { return get(item) ? get(item)->price : 0; }
    string leader(const string& item) { return get(item) ? get(item)->leader : "-"; }
    long long ends(const string& item) { return get(item) ? get(item)->end : 0; }
    string bid(const string& item, const string& name, long long amount) {
        return run(item, [&](Auction& a) { return a.bid(name, amount); });
    }
    string autoBid(const string& item, const string& name, long long limit) {
        return run(item, [&](Auction& a) { return a.autoBid(name, limit); });
    }
    bool stop(const string& item, const string& name) { return get(item) && get(item)->stop(name); }
    int closeEnded() {
        vector<shared_ptr<Auction>> ended;
        for (const auto& a : auctions)
            if (a->isOpen && a->end <= clock->now()) ended.push_back(a);
        stable_sort(ended.begin(), ended.end(), [](const auto& a, const auto& b) { return a->end < b->end; });
        for (const auto& a : ended) {
            a->isOpen = false;
            if (a->isSold()) watcher->sold(a->item, a->leader, a->price);
            else watcher->unsold(a->item);
        }
        return ended.size();
    }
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
