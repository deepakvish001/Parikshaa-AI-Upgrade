#include <bits/stdc++.h>
using namespace std;

struct Offer {
    virtual ~Offer() = default;
    virtual long long priceAfter(long long total) const = 0;
};

class NoOffer : public Offer {
public:
    long long priceAfter(long long total) const override { return total; }
};

class FlatOff : public Offer {
    long long amount;

public:
    explicit FlatOff(long long amount) : amount(amount) {}
    long long priceAfter(long long total) const override { return max(0LL, total - amount); }
};

class PercentOff : public Offer {
    long long percent;

public:
    explicit PercentOff(long long percent) : percent(percent) {}
    long long priceAfter(long long total) const override { return total - total * percent / 100; }
};

class Counter {
    shared_ptr<Offer> offer;
    long long sum = 0;

public:
    explicit Counter(shared_ptr<Offer> offer) : offer(move(offer)) {}
    void setOffer(shared_ptr<Offer> other) { offer = move(other); }
    long long bill(long long total) {
        long long price = offer->priceAfter(total);
        sum += price;
        return price;
    }
    long long earned() const { return sum; }
};

// ---- The program around your classes. ----
class HalfAbove : public Offer {
    long long limit;

public:
    explicit HalfAbove(long long limit) : limit(limit) {}
    long long priceAfter(long long total) const override { return total - max(0LL, total - limit) / 2; }
};

int main() {
    int q;
    cin >> q;
    vector<Counter> counters{Counter(make_shared<NoOffer>()), Counter(make_shared<NoOffer>())};
    while (q--) {
        string name;
        long long c, a = 0;
        cin >> name >> c;
        if (name != "none" && name != "earned") cin >> a;
        Counter& counter = counters[c - 1];
        if (name == "none") counter.setOffer(make_shared<NoOffer>());
        else if (name == "flat") counter.setOffer(make_shared<FlatOff>(a));
        else if (name == "percent") counter.setOffer(make_shared<PercentOff>(a));
        else if (name == "half") counter.setOffer(make_shared<HalfAbove>(a));
        else cout << (name == "bill" ? counter.bill(a) : counter.earned()) << "\n";
    }
}
