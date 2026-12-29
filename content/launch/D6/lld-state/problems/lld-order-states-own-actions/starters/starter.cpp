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
public:
    Order(int amount, shared_ptr<OrderState> start) {} // TODO: the order, PlacedState and the states after it
    int amount() const { return 0; }
    shared_ptr<OrderState> state() const { return nullptr; }
    void moveTo(shared_ptr<OrderState> state) {}
    vector<string> actions() const { return {}; }
    string act(const string& action) { return ""; }
    vector<string> history() const { return {}; }
};

class PlacedState : public OrderState {
public:
    string name() const override { return "placed"; }
    vector<string> actions() const override { return {}; }
    string perform(const string& action, Order& order) override { return ""; }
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
