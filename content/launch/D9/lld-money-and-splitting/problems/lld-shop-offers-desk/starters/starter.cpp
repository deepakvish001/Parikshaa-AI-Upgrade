#include <bits/stdc++.h>
using namespace std;

struct BasketView {
    virtual ~BasketView() = default;
    virtual long long count(const string& item) const = 0;
    virtual long long price(const string& item) const = 0;
    virtual long long total() const = 0;
};

struct Offer {
    virtual ~Offer() = default;
    virtual string name() const = 0;
    virtual long long saving(const BasketView& basket) const = 0;
};

class Basket : public BasketView {
public:
    void put(const string& item, long long price, long long count) {} // TODO
    bool take(const string& item, long long count) { return false; }
    long long count(const string& item) const override { return 0; }
    long long price(const string& item) const override { return 0; }
    long long total() const override { return 0; }
};

class FreeUnits : public Offer {
public:
    FreeUnits(const string& name, const string& item, long long buy, long long free) {}
    string name() const override { return ""; }
    long long saving(const BasketView& basket) const override { return 0; }
};

class ItemPercent : public Offer {
public:
    ItemPercent(const string& name, const string& item, long long percent) {}
    string name() const override { return ""; }
    long long saving(const BasketView& basket) const override { return 0; }
};

class PairPrice : public Offer {
public:
    PairPrice(const string& name, const string& first, const string& second, long long price) {}
    string name() const override { return ""; }
    long long saving(const BasketView& basket) const override { return 0; }
};

class OfferDesk {
public:
    void addOffer(const string& group, shared_ptr<Offer> offer) {}
    bool endOffer(const string& name) { return false; }
    vector<string> bill(const BasketView& basket) const { return {}; }
};

// ---- The program around your classes. ----
class BigBasket : public Offer {
    string title;
    long long least, amount;

public:
    BigBasket(const string& name, long long least, long long amount) : title(name), least(least), amount(amount) {}
    string name() const override { return title; }
    long long saving(const BasketView& basket) const override { return basket.total() >= least ? amount : 0; }
};

int main() {
    int q;
    cin >> q;
    OfferDesk desk;
    map<string, Basket> baskets;
    Basket* basket = &baskets["main"];
    while (q--) {
        string name, a, b, c, d;
        long long x, y;
        cin >> name;
        if (name == "bill") {
            string text;
            for (const string& word : desk.bill(*basket)) text += (text.empty() ? "" : " ") + word;
            cout << text << "\n";
            continue;
        }
        cin >> a;
        if (name == "basket") basket = &baskets[a];
        else if (name == "put") { cin >> x >> y; basket->put(a, x, y); }
        else if (name == "take") { cin >> x; cout << (basket->take(a, x) ? "yes" : "no") << "\n"; }
        else if (name == "free") { cin >> b >> c >> x >> y; desk.addOffer(a, make_shared<FreeUnits>(b, c, x, y)); }
        else if (name == "percent") { cin >> b >> c >> x; desk.addOffer(a, make_shared<ItemPercent>(b, c, x)); }
        else if (name == "pair") { cin >> b >> c >> d >> x; desk.addOffer(a, make_shared<PairPrice>(b, c, d, x)); }
        else if (name == "big") { cin >> b >> x >> y; desk.addOffer(a, make_shared<BigBasket>(b, x, y)); }
        else cout << (desk.endOffer(a) ? "yes" : "no") << "\n";
    }
}
