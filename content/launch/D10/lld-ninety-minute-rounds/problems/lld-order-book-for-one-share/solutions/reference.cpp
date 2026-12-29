#include <bits/stdc++.h>
using namespace std;

struct Terms {
    virtual ~Terms() = default;
    virtual bool mayStart(int wanted, int available) const = 0;
    virtual bool restWaits() const = 0;
};

struct Tape {
    virtual ~Tape() = default;
    virtual void trade(const string& buyId, const string& sellId, int price, int quantity) = 0;
};

class Stay : public Terms {
public:
    bool mayStart(int, int) const override { return true; }
    bool restWaits() const override { return true; }
};

class NowOnly : public Terms {
public:
    bool mayStart(int, int) const override { return true; }
    bool restWaits() const override { return false; }
};

class AllNow : public Terms {
public:
    bool mayStart(int wanted, int available) const override { return available >= wanted; }
    bool restWaits() const override { return false; }
};

struct Order {
    string id;
    bool buying;
    int price;
    int left;  // 0 as soon as it does not wait any more
};

// The waiting orders of one side, in the order in which they trade.
class Side {
    int direction;  // 1: a low price is good, -1: a high one
    vector<Order*> orders;

    bool goodEnough(int price, int limit) const { return direction * price <= direction * limit; }

public:
    explicit Side(int direction) : direction(direction) {}

    void add(Order* order) {
        size_t i = 0;
        while (i < orders.size() && goodEnough(orders[i]->price, order->price)) i++;
        orders.insert(orders.begin() + i, order);
    }

    void remove(Order* order) { orders.erase(find(orders.begin(), orders.end(), order)); }

    vector<Order*> accepted(int limit) const {
        vector<Order*> list;
        for (Order* o : orders)
            if (goodEnough(o->price, limit)) list.push_back(o);
        return list;
    }

    vector<string> levels() const {
        vector<string> texts;
        for (size_t i = 0; i < orders.size();) {
            int price = orders[i]->price, sum = 0;
            for (; i < orders.size() && orders[i]->price == price; i++) sum += orders[i]->left;
            texts.push_back(to_string(price) + ":" + to_string(sum));
        }
        return texts;
    }
};

class OrderBook {
    shared_ptr<Tape> tape;
    Side buyers{-1}, sellers{1};
    map<string, unique_ptr<Order>> orders;

    Side& sideOf(const Order& order) { return order.buying ? buyers : sellers; }

    Order* waiting(const string& id) const {
        auto it = orders.find(id);
        return it == orders.end() || it->second->left == 0 ? nullptr : it->second.get();
    }

    int place(const Order& wish, Side& other, const Terms& terms) {
        if (orders.count(wish.id)) return -1;
        Order* order = (orders[wish.id] = make_unique<Order>(wish)).get();
        vector<Order*> accepted = other.accepted(order->price);
        int available = 0;
        for (Order* old : accepted) available += old->left;
        if (!terms.mayStart(wish.left, available)) {
            order->left = 0;
            return 0;
        }
        for (Order* old : accepted) {
            if (order->left == 0) break;
            trade(*order, *old);
        }
        int traded = wish.left - order->left;
        if (order->left > 0 && terms.restWaits()) sideOf(*order).add(order);
        else order->left = 0;
        return traded;
    }

    void trade(Order& order, Order& old) {
        int quantity = min(order.left, old.left);
        order.left -= quantity;
        old.left -= quantity;
        if (old.left == 0) sideOf(old).remove(&old);
        const Order& buyer = order.buying ? order : old;
        const Order& seller = order.buying ? old : order;
        tape->trade(buyer.id, seller.id, old.price, quantity);
    }

public:
    explicit OrderBook(shared_ptr<Tape> tape) : tape(std::move(tape)) {}

    int buy(const string& id, int price, int quantity, const Terms& terms) {
        return place({id, true, price, quantity}, sellers, terms);
    }

    int sell(const string& id, int price, int quantity, const Terms& terms) {
        return place({id, false, price, quantity}, buyers, terms);
    }

    int left(const string& id) const {
        Order* order = waiting(id);
        return order ? order->left : 0;
    }

    int cancel(const string& id) {
        Order* order = waiting(id);
        if (!order) return 0;
        sideOf(*order).remove(order);
        return exchange(order->left, 0);
    }

    bool change(const string& id, int quantity) {
        Order* order = waiting(id);
        if (!order) return false;
        if (exchange(order->left, quantity) < quantity) {
            sideOf(*order).remove(order);
            sideOf(*order).add(order);
        }
        return true;
    }

    vector<string> bids() const { return buyers.levels(); }
    vector<string> asks() const { return sellers.levels(); }
};

// ---- The program around your classes. ----
class AtLeast : public Terms {
    int least;

public:
    explicit AtLeast(int least) : least(least) {}
    bool mayStart(int wanted, int available) const override { return available >= min(least, wanted); }
    bool restWaits() const override { return true; }
};

struct Paper : Tape {
    vector<string> lines;
    void trade(const string& buyId, const string& sellId, int price, int quantity) override {
        lines.push_back(buyId + ":" + sellId + ":" + to_string(price) + ":" + to_string(quantity));
    }
};

void show(const vector<string>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
}

int main() {
    int q, k = 0;
    cin >> q;
    shared_ptr<Paper> papers[2] = {make_shared<Paper>(), make_shared<Paper>()};
    OrderBook books[2] = {OrderBook(papers[0]), OrderBook(papers[1])};
    while (q--) {
        string name, id, how;
        int price, quantity, n;
        cin >> name;
        if (name == "share") { cin >> k; k--; continue; }
        OrderBook& book = books[k];
        if (name == "buy" || name == "sell") {
            cin >> id >> price >> quantity >> how;
            unique_ptr<Terms> terms;
            if (how == "stay") terms = make_unique<Stay>();
            else if (how == "now") terms = make_unique<NowOnly>();
            else if (how == "all") terms = make_unique<AllNow>();
            else { cin >> n; terms = make_unique<AtLeast>(n); }
            cout << (name == "buy" ? book.buy(id, price, quantity, *terms) : book.sell(id, price, quantity, *terms));
        }
        else if (name == "left") { cin >> id; cout << book.left(id); }
        else if (name == "cancel") { cin >> id; cout << book.cancel(id); }
        else if (name == "change") { cin >> id >> quantity; cout << (book.change(id, quantity) ? "yes" : "no"); }
        else if (name == "bids") show(book.bids());
        else if (name == "asks") show(book.asks());
        else { show(papers[k]->lines); papers[k]->lines.clear(); }
        cout << "\n";
    }
}
