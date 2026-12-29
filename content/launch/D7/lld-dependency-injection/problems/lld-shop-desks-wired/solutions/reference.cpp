#include <bits/stdc++.h>
using namespace std;

struct Catalog {
    virtual ~Catalog() = default;
    virtual int priceOf(const string& item) const = 0;
};

struct Messenger {
    virtual ~Messenger() = default;
    virtual void send(const string& customer, const string& text) = 0;
};

class Ledger {
    int sum = 0;

public:
    void add(int amount) { sum += amount; }
    int total() const { return sum; }
};

class OrderDesk;
class RefundDesk;

struct Shop {
    shared_ptr<OrderDesk> orders;
    shared_ptr<RefundDesk> refunds;
    shared_ptr<Ledger> ledger;
};

class OrderDesk {
    shared_ptr<Catalog> catalog;
    shared_ptr<Ledger> ledger;
    shared_ptr<Messenger> messenger;

public:
    OrderDesk(shared_ptr<Catalog> catalog, shared_ptr<Ledger> ledger, shared_ptr<Messenger> messenger)
        : catalog(catalog), ledger(ledger), messenger(messenger) {}
    int order(const string& customer, const string& item, int count) {
        int price = catalog->priceOf(item);
        if (price == 0) return -1;
        int cost = price * count;
        ledger->add(cost);
        messenger->send(customer, "paid " + to_string(cost));
        return cost;
    }
};

class RefundDesk {
    shared_ptr<Ledger> ledger;
    shared_ptr<Messenger> messenger;

public:
    RefundDesk(shared_ptr<Ledger> ledger, shared_ptr<Messenger> messenger) : ledger(ledger), messenger(messenger) {}
    bool refund(const string& customer, int amount) {
        if (amount > ledger->total()) return false;
        ledger->add(-amount);
        messenger->send(customer, "back " + to_string(amount));
        return true;
    }
};

Shop wireShop(shared_ptr<Catalog> catalog, shared_ptr<Messenger> messenger) {
    auto ledger = make_shared<Ledger>();
    return Shop{make_shared<OrderDesk>(catalog, ledger, messenger), make_shared<RefundDesk>(ledger, messenger), ledger};
}

// ---- The program around your classes. ----
struct TableCatalog : Catalog {
    map<string, int> prices;
    int priceOf(const string& item) const override { return prices.count(item) ? prices.at(item) : 0; }
};

struct PrintingMessenger : Messenger {
    string shop;
    explicit PrintingMessenger(string shop) : shop(shop) {}
    void send(const string& customer, const string& text) override {
        cout << shop << " " << customer << " " << text << "\n";
    }
};

struct OnePrice : Catalog {
    int price;
    explicit OnePrice(int price) : price(price) {}
    int priceOf(const string&) const override { return price; }
};

struct CountingMessenger : Messenger {
    int sent = 0;
    void send(const string&, const string&) override { sent++; }
};

int main() {
    map<string, shared_ptr<TableCatalog>> catalogs;
    map<string, Shop> shops;
    for (string name : {"north", "south"}) {
        catalogs[name] = make_shared<TableCatalog>();
        shops[name] = wireShop(catalogs[name], make_shared<PrintingMessenger>(name));
    }
    int q, n, m;
    cin >> q;
    while (q--) {
        string name, shop, customer, item;
        cin >> name;
        if (name == "price") { cin >> shop >> item >> n; catalogs[shop]->prices[item] = n; }
        else if (name == "order") {
            cin >> shop >> customer >> item >> n;
            int cost = shops[shop].orders->order(customer, item, n);
            cout << cost << "\n";
        } else if (name == "refund") {
            cin >> shop >> customer >> n;
            bool done = shops[shop].refunds->refund(customer, n);
            cout << (done ? "yes" : "no") << "\n";
        } else if (name == "total") { cin >> shop; cout << shops[shop].ledger->total() << "\n"; }
        else {
            cin >> n >> m;
            auto ledger = make_shared<Ledger>();
            auto messenger = make_shared<CountingMessenger>();
            OrderDesk desk(make_shared<OnePrice>(n), ledger, messenger);
            int cost = desk.order("test", "thing", m);
            cout << cost << " " << ledger->total() << " " << messenger->sent << "\n";
        }
    }
}
