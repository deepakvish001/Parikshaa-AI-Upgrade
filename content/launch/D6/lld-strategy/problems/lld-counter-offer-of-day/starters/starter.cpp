#include <bits/stdc++.h>
using namespace std;

struct Offer {
    virtual ~Offer() = default;
    virtual long long priceAfter(long long total) const = 0;
};

class NoOffer : public Offer {
public:
    long long priceAfter(long long total) const override { return 0; } // TODO
};

class FlatOff : public Offer {
public:
    explicit FlatOff(long long amount) {}
    long long priceAfter(long long total) const override { return 0; }
};

class PercentOff : public Offer {
public:
    explicit PercentOff(long long percent) {}
    long long priceAfter(long long total) const override { return 0; }
};

class Counter {
public:
    explicit Counter(shared_ptr<Offer> offer) {}
    void setOffer(shared_ptr<Offer> offer) {}
    long long bill(long long total) { return 0; }
    long long earned() const { return 0; }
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
