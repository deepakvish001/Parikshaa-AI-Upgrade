#include <bits/stdc++.h>
using namespace std;

struct RiderRule {
    virtual ~RiderRule() = default;
    virtual int cost(int steps, int done) const = 0;
};

struct Log {
    virtual ~Log() = default;
    virtual void assigned(const string& order, const string& rider) = 0;
};

class Nearest : public RiderRule {
public:
    int cost(int steps, int) const override { return steps; }
};

class FewestDone : public RiderRule {
public:
    int cost(int, int done) const override { return done; }
};

struct Place {
    int x, y;
};

struct Order;

struct Rider {
    string name;
    Place place;
    int done = 0;
    bool resting = false;
    Order* order = nullptr;

    Rider(string name, Place place) : name(std::move(name)), place(place) {}
    bool isFree() const { return !order && !resting; }
    int stepsTo(const Place& to) const { return abs(place.x - to.x) + abs(place.y - to.y); }
};

struct Order {
    string id;
    Place start, end;
    string state = "waiting";
    Rider* rider = nullptr;

    Order(string id, Place start, Place end) : id(std::move(id)), start(start), end(end) {}
    bool isClosed() const { return state == "done" || state == "cancelled"; }

    // Ends the order and returns the rider who had it, or nullptr.
    Rider* close(const string& last) {
        Rider* had = rider;
        state = last;
        rider = nullptr;
        if (had) had->order = nullptr;
        return had;
    }
};

class Dispatcher {
    shared_ptr<RiderRule> rule;
    shared_ptr<Log> log;
    vector<unique_ptr<Rider>> riders;  // in the order of adding
    map<string, unique_ptr<Order>> orders;
    deque<Order*> waiting;

    Rider* findRider(const string& name) const {
        for (const auto& rider : riders)
            if (rider->name == name) return rider.get();
        return nullptr;
    }

    Order* findOrder(const string& id) const {
        auto it = orders.find(id);
        return it == orders.end() ? nullptr : it->second.get();
    }

    void assign(Order* order, Rider* rider) {
        order->rider = rider;
        rider->order = order;
        order->state = "on:" + rider->name;
        log->assigned(order->id, rider->name);
    }

    // Every way to become free ends here.
    void serve(Rider* rider) {
        if (!rider->isFree() || waiting.empty()) return;
        Order* oldest = waiting.front();
        waiting.pop_front();
        assign(oldest, rider);
    }

    bool setResting(const string& name, bool resting) {
        Rider* rider = findRider(name);
        if (!rider || rider->resting == resting) return false;
        rider->resting = resting;
        serve(rider);
        return true;
    }

public:
    Dispatcher(shared_ptr<RiderRule> rule, shared_ptr<Log> log) : rule(std::move(rule)), log(std::move(log)) {}

    void setRule(shared_ptr<RiderRule> next) { rule = std::move(next); }

    bool addRider(const string& name, int x, int y) {
        if (findRider(name)) return false;
        riders.push_back(make_unique<Rider>(name, Place{x, y}));
        serve(riders.back().get());
        return true;
    }

    string order(const string& id, int fromX, int fromY, int toX, int toY) {
        if (findOrder(id)) return "no";
        orders[id] = make_unique<Order>(id, Place{fromX, fromY}, Place{toX, toY});
        Order* order = orders[id].get();
        Rider* best = nullptr;
        int lowest = 0;
        for (const auto& rider : riders) {
            if (!rider->isFree()) continue;
            int cost = rule->cost(rider->stepsTo(order->start), rider->done);
            if (!best || cost < lowest) best = rider.get(), lowest = cost;
        }
        if (best) assign(order, best);
        else waiting.push_back(order);
        return order->state;
    }

    bool delivered(const string& id) {
        Order* order = findOrder(id);
        if (!order || !order->rider) return false;
        Rider* rider = order->close("done");
        rider->place = order->end;
        rider->done++;
        serve(rider);
        return true;
    }

    bool cancel(const string& id) {
        Order* order = findOrder(id);
        if (!order || order->isClosed()) return false;
        Rider* rider = order->close("cancelled");
        if (rider) serve(rider);
        else waiting.erase(find(waiting.begin(), waiting.end(), order));
        return true;
    }

    bool rest(const string& rider) { return setResting(rider, true); }
    bool back(const string& rider) { return setResting(rider, false); }

    string status(const string& id) const {
        Order* order = findOrder(id);
        return order ? order->state : "unknown";
    }
};

// ---- The program around your classes. ----
class Mixed : public RiderRule {
    int weight;

public:
    explicit Mixed(int weight) : weight(weight) {}
    int cost(int steps, int done) const override { return steps + weight * done; }
};

struct Diary : Log {
    string entries;
    void assigned(const string& order, const string& rider) override {
        entries += (entries.empty() ? "" : " ") + order + ">" + rider;
    }
};

string text(bool b) { return b ? "yes" : "no"; }

int main() {
    int q, x, y, u, v;
    cin >> q;
    auto diary = make_shared<Diary>();
    Dispatcher desk(make_shared<Nearest>(), diary);
    while (q--) {
        string name, a, said;
        cin >> name;
        if (name == "nearest") { desk.setRule(make_shared<Nearest>()); continue; }
        if (name == "fewest") { desk.setRule(make_shared<FewestDone>()); continue; }
        if (name == "mixed") { cin >> x; desk.setRule(make_shared<Mixed>(x)); continue; }
        if (name != "log") cin >> a;
        if (name == "log") { said = diary->entries.empty() ? "-" : diary->entries; diary->entries.clear(); }
        else if (name == "rider") { cin >> x >> y; said = text(desk.addRider(a, x, y)); }
        else if (name == "order") { cin >> x >> y >> u >> v; said = desk.order(a, x, y, u, v); }
        else if (name == "delivered") said = text(desk.delivered(a));
        else if (name == "cancel") said = text(desk.cancel(a));
        else if (name == "rest") said = text(desk.rest(a));
        else if (name == "back") said = text(desk.back(a));
        else said = desk.status(a);
        cout << said << "\n";
    }
}
