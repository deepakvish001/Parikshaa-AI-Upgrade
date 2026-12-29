#include <bits/stdc++.h>
using namespace std;

struct Stock {
    virtual ~Stock() = default;
    virtual int count(const string& item) = 0;
    virtual void change(const string& item, int by) = 0;
};

class Counter {
    static const int MOST_IN_ONE_SALE = 10;
    shared_ptr<Stock> stock;

public:
    explicit Counter(shared_ptr<Stock> stock) : stock(move(stock)) {}

    int left(const string& item) { return max(0, stock->count(item)); }

    string sell(const string& item, int n) {
        if (n > MOST_IN_ONE_SALE) return "limit";
        int there = stock->count(item);
        if (there < 0) return "unknown";
        if (there < n) return "short";
        stock->change(item, -n);
        return "sold";
    }

    string restock(const string& item, int n) {
        if (stock->count(item) < 0) return "unknown";
        stock->change(item, n);
        return "ok";
    }

    void useStock(shared_ptr<Stock> other) { stock = move(other); }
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
