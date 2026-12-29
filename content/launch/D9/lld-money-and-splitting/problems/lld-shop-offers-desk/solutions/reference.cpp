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
    struct Line {
        long long units = 0, price = 0;
    };
    map<string, Line> lines;

public:
    void put(const string& item, long long price, long long count) {
        lines[item].units += count;
        lines[item].price = price;
    }
    bool take(const string& item, long long count) {
        if (this->count(item) < count) return false;
        lines[item].units -= count;
        return true;
    }
    long long count(const string& item) const override {
        auto it = lines.find(item);
        return it == lines.end() ? 0 : it->second.units;
    }
    long long price(const string& item) const override { return count(item) > 0 ? lines.at(item).price : 0; }
    long long total() const override {
        long long sum = 0;
        for (const auto& entry : lines) sum += entry.second.units * entry.second.price;
        return sum;
    }
};

class NamedOffer : public Offer {
    string title;

public:
    explicit NamedOffer(const string& name) : title(name) {}
    string name() const override { return title; }
};

class FreeUnits : public NamedOffer {
    string item;
    long long buy, free;

public:
    FreeUnits(const string& name, const string& item, long long buy, long long free)
        : NamedOffer(name), item(item), buy(buy), free(free) {}
    long long saving(const BasketView& basket) const override {
        return basket.count(item) / (buy + free) * free * basket.price(item);
    }
};

class ItemPercent : public NamedOffer {
    string item;
    long long percent;

public:
    ItemPercent(const string& name, const string& item, long long percent)
        : NamedOffer(name), item(item), percent(percent) {}
    long long saving(const BasketView& basket) const override {
        return basket.count(item) * basket.price(item) * percent / 100;
    }
};

class PairPrice : public NamedOffer {
    string first, second;
    long long price;

public:
    PairPrice(const string& name, const string& first, const string& second, long long price)
        : NamedOffer(name), first(first), second(second), price(price) {}
    long long saving(const BasketView& basket) const override {
        long long pairs = min(basket.count(first), basket.count(second));
        return pairs * max(0LL, basket.price(first) + basket.price(second) - price);
    }
};

class OfferDesk {
    map<string, vector<shared_ptr<Offer>>> groups;

public:
    void addOffer(const string& group, shared_ptr<Offer> offer) { groups[group].push_back(move(offer)); }

    bool endOffer(const string& name) {
        for (auto& entry : groups) {
            auto& offers = entry.second;
            for (size_t i = 0; i < offers.size(); i++) {
                if (offers[i]->name() != name) continue;
                offers.erase(offers.begin() + i);
                return true;
            }
        }
        return false;
    }

    vector<string> bill(const BasketView& basket) const {
        long long left = basket.total();
        vector<string> words{"total:" + to_string(left)};
        for (const auto& entry : groups) {
            string name;
            long long best = 0;
            for (const auto& offer : entry.second) {
                long long saving = offer->saving(basket);
                if (saving > best) {
                    best = saving;
                    name = offer->name();
                }
            }
            best = min(best, left);
            if (best > 0) words.push_back(name + ":" + to_string(best));
            left -= best;
        }
        words.push_back("pay:" + to_string(left));
        return words;
    }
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
