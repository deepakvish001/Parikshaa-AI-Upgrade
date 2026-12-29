#include <bits/stdc++.h>
using namespace std;

class Order;

struct OrderState {
    virtual ~OrderState() = default;
    virtual string name() const = 0;
    virtual vector<string> actions() const = 0;
    virtual string perform(const string& action, Order& order) = 0;
};

class Order {
    int price;
    shared_ptr<OrderState> now;
    vector<string> names;

public:
    Order(int amount, shared_ptr<OrderState> start) : price(amount) { moveTo(start); }
    int amount() const { return price; }
    shared_ptr<OrderState> state() const { return now; }
    void moveTo(shared_ptr<OrderState> state) {
        now = state;
        names.push_back(state->name());
    }
    vector<string> actions() const { return now->actions(); }
    string act(const string& action) {
        auto same = now; // stays alive while it puts another state in its place
        auto allowed = same->actions();
        if (find(allowed.begin(), allowed.end(), action) == allowed.end())
            return "cannot " + action + " while " + same->name();
        return same->perform(action, *this);
    }
    vector<string> history() const { return names; }
};

class FinalState : public OrderState {
    string word;

public:
    explicit FinalState(const string& word) : word(word) {}
    string name() const override { return word; }
    vector<string> actions() const override { return {}; }
    string perform(const string&, Order&) override { return ""; }
};

class DeliveredState : public OrderState {
public:
    string name() const override { return "delivered"; }
    vector<string> actions() const override { return {"return"}; }
    string perform(const string&, Order& order) override {
        order.moveTo(make_shared<FinalState>("returned"));
        return "returned, " + to_string(order.amount()) + " paid back";
    }
};

class ShippedState : public OrderState {
    int missed = 0;

public:
    string name() const override { return "shipped"; }
    vector<string> actions() const override { return {"deliver", "miss"}; }
    string perform(const string& action, Order& order) override {
        if (action == "deliver") {
            order.moveTo(make_shared<DeliveredState>());
            return "delivered";
        }
        if (++missed < 3) return "nobody home, try " + to_string(missed);
        order.moveTo(make_shared<FinalState>("cancelled"));
        return "sent back, " + to_string(order.amount()) + " paid back";
    }
};

class PaidState : public OrderState {
public:
    string name() const override { return "paid"; }
    vector<string> actions() const override { return {"cancel", "ship"}; }
    string perform(const string& action, Order& order) override {
        if (action == "ship") {
            order.moveTo(make_shared<ShippedState>());
            return "on the way";
        }
        order.moveTo(make_shared<FinalState>("cancelled"));
        return "cancelled, " + to_string(order.amount()) + " paid back";
    }
};

class PlacedState : public OrderState {
public:
    string name() const override { return "placed"; }
    vector<string> actions() const override { return {"cancel", "pay"}; }
    string perform(const string& action, Order& order) override {
        if (action == "pay") {
            order.moveTo(make_shared<PaidState>());
            return "paid " + to_string(order.amount());
        }
        order.moveTo(make_shared<FinalState>("cancelled"));
        return "cancelled, nothing to pay back";
    }
};

// ---- The program around your classes. ----
class DraftState : public OrderState {
public:
    string name() const override { return "draft"; }
    vector<string> actions() const override { return {"submit"}; }
    string perform(const string&, Order& order) override {
        order.moveTo(make_shared<PlacedState>());
        return "sent in";
    }
};

class CheckState : public OrderState {
    shared_ptr<OrderState> before;
    int notes = 0;

public:
    explicit CheckState(shared_ptr<OrderState> before) : before(before) {}
    string name() const override { return "check"; }
    vector<string> actions() const override { return {"approve", "note"}; }
    string perform(const string& action, Order& order) override {
        if (action == "note") return "note " + to_string(++notes);
        order.moveTo(before);
        return "approved";
    }
};

string show(const vector<string>& words) {
    string line;
    for (const auto& w : words) line += (line.empty() ? "" : " ") + w;
    return line.empty() ? "-" : line;
}

int main() {
    int q, amount;
    cin >> q;
    map<string, shared_ptr<Order>> orders;
    while (q--) {
        string name, who, action;
        cin >> name >> who;
        if (name == "order") { cin >> amount; orders[who] = make_shared<Order>(amount, make_shared<PlacedState>()); continue; }
        if (name == "draft") { cin >> amount; orders[who] = make_shared<Order>(amount, make_shared<DraftState>()); continue; }
        Order& order = *orders[who];
        if (name == "check") { order.moveTo(make_shared<CheckState>(order.state())); continue; }
        if (name == "act") { cin >> action; cout << order.act(action) << "\n"; }
        else cout << show(name == "actions" ? order.actions() : order.history()) << "\n";
    }
}
