#include <bits/stdc++.h>
using namespace std;

class Order {
public:
    map<string, long long> amounts;
    set<string> marks;

    long long amount(const string& name) const {
        auto it = amounts.find(name);
        return it == amounts.end() ? 0 : it->second;
    }

    bool has(const string& mark) const { return marks.count(mark) > 0; }
};

struct Condition {
    virtual ~Condition() = default;
    virtual bool holds(const Order& order) const = 0;
};

class Above : public Condition {
public:
    Above(string name, long long limit) {} // TODO
    bool holds(const Order& order) const override { return false; }
};

class Below : public Condition {
public:
    Below(string name, long long limit) {}
    bool holds(const Order& order) const override { return false; }
};

class Marked : public Condition {
public:
    explicit Marked(string mark) {}
    bool holds(const Order& order) const override { return false; }
};

class Both : public Condition {
public:
    Both(shared_ptr<Condition> first, shared_ptr<Condition> second) {}
    bool holds(const Order& order) const override { return false; }
};

class ConditionReader {
public:
    shared_ptr<Condition> read(const string& text) const { return make_shared<Marked>(text); }
};

// ---- The program around your classes. ----
class Every : public Condition {
    long long step;

public:
    static int asked;
    explicit Every(long long step) : step(step) {}
    bool holds(const Order& order) const override {
        asked++;
        return order.amount("total") % step == 0;
    }
};

int Every::asked = 0;

int main() {
    int q;
    cin >> q;
    Order order;
    map<string, shared_ptr<Condition>> rules;
    while (q--) {
        string name, a, b, c;
        long long number;
        cin >> name;
        if (name == "rule") { cin >> a; getline(cin >> ws, b); rules[a] = ConditionReader().read(b); }
        else if (name == "every") { cin >> a >> number; rules[a] = make_shared<Every>(number); }
        else if (name == "both") { cin >> a >> b >> c; rules[a] = make_shared<Both>(rules[b], rules[c]); }
        else if (name == "set") { cin >> a >> number; order.amounts[a] = number; }
        else if (name == "mark") { cin >> a; order.marks.insert(a); }
        else if (name == "unmark") { cin >> a; order.marks.erase(a); }
        else if (name == "new") order = Order();
        else if (name == "check") { cin >> a; cout << (rules[a]->holds(order) ? "yes" : "no") << "\n"; }
        else cout << Every::asked << "\n";
    }
}
