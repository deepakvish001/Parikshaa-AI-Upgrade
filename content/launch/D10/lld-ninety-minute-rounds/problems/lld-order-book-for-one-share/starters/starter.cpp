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
    bool mayStart(int wanted, int available) const override { return false; } // TODO
    bool restWaits() const override { return false; }
};

class NowOnly : public Terms {
public:
    bool mayStart(int wanted, int available) const override { return false; }
    bool restWaits() const override { return false; }
};

class AllNow : public Terms {
public:
    bool mayStart(int wanted, int available) const override { return false; }
    bool restWaits() const override { return false; }
};

class OrderBook {
public:
    explicit OrderBook(shared_ptr<Tape> tape) {}
    int buy(const string& id, int price, int quantity, const Terms& terms) { return 0; }
    int sell(const string& id, int price, int quantity, const Terms& terms) { return 0; }
    int left(const string& id) const { return 0; }
    int cancel(const string& id) { return 0; }
    bool change(const string& id, int quantity) { return false; }
    vector<string> bids() const { return {}; }
    vector<string> asks() const { return {}; }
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
