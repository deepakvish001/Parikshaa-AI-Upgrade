#include <bits/stdc++.h>
using namespace std;

struct Stock {
    virtual ~Stock() = default;
    virtual int count(const string& item) = 0;
    virtual void change(const string& item, int by) = 0;
};

class StockGateway {
    shared_ptr<Stock> stock;

public:
    explicit StockGateway(shared_ptr<Stock> stock) : stock(stock) {}
    int count(const string& item) { return stock->count(item); }
    void change(const string& item, int by) { stock->change(item, by); }
};

class StockService {
    static const int MOST_IN_ONE_SALE = 10;
    StockGateway gateway;

public:
    explicit StockService(shared_ptr<Stock> stock) : gateway(stock) {}
    bool allows(int n) const { return n <= MOST_IN_ONE_SALE; }
    bool knows(const string& item) { return gateway.count(item) >= 0; }
    int left(const string& item) { return knows(item) ? gateway.count(item) : 0; }
    void change(const string& item, int by) { gateway.change(item, by); }
};

class Counter {
    // TODO: talk to the stock directly, and make useStock work
    shared_ptr<Stock> stock;
    StockService service;

public:
    explicit Counter(shared_ptr<Stock> stock) : stock(stock), service(stock) {}

    int left(const string& item) { return service.left(item); }

    string sell(const string& item, int n) {
        if (!service.allows(n)) return "limit";
        if (!service.knows(item)) return "unknown";
        if (service.left(item) < n) return "short";
        service.change(item, -n);
        return "sold";
    }

    string restock(const string& item, int n) {
        if (!service.knows(item)) return "unknown";
        service.change(item, n);
        return "ok";
    }

    void useStock(shared_ptr<Stock> other) { stock = other; }
};

// ---- The program around your classes. ----
struct Shelf : Stock {
    unordered_map<string, int> items;
    int counts = 0, changes = 0;
    int count(const string& item) override {
        counts++;
        auto it = items.find(item);
        return it == items.end() ? -1 : it->second;
    }

    void change(const string& item, int by) override {
        changes++;
        items[item] += by;
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Shelf>> shelves = {{"a", make_shared<Shelf>()}, {"b", make_shared<Shelf>()}};
    vector<Counter> counters(2, Counter(shelves["a"]));
    while (q--) {
        string command, who, item;
        int n;
        cin >> command >> who;
        if (command == "calls") {
            cout << shelves[who]->counts << " " << shelves[who]->changes << "\n";
            continue;
        }
        cin >> item;
        if (command == "put") { cin >> n; shelves[who]->items[item] = n; continue; }
        Counter& counter = counters[who == "1" ? 0 : 1];
        if (command == "left") cout << counter.left(item) << "\n";
        else if (command == "sell") { cin >> n; cout << counter.sell(item, n) << "\n"; }
        else if (command == "restock") { cin >> n; cout << counter.restock(item, n) << "\n"; }
        else counter.useStock(shelves[item]);
    }
}
