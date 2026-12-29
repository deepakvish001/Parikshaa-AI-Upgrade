#include <bits/stdc++.h>
using namespace std;

struct Discount {
    virtual ~Discount() = default;
    virtual long long amountOff(long long total) const = 0;
};

class FlatOff : public Discount {
    long long amount, least;

public:
    FlatOff(long long amount, long long least) : amount(amount), least(least) {}
    long long amountOff(long long total) const override { return total >= least ? amount : 0; }
};

class PercentOff : public Discount {
    long long percent, cap;

public:
    PercentOff(long long percent, long long cap) : percent(percent), cap(cap) {}
    long long amountOff(long long total) const override { return min(cap, total * percent / 100); }
};

class Bill {
    long long sum = 0;
    vector<shared_ptr<Discount>> discounts;

public:
    void addItem(long long price, long long quantity) { sum += price * quantity; }
    void addDiscount(shared_ptr<Discount> discount) { discounts.push_back(move(discount)); }
    long long total() const { return sum; }
    long long payable() const {
        long long off = 0;
        for (const auto& d : discounts) off += d->amountOff(sum);
        return max(0LL, sum - off);
    }
};

// ---- The program around your classes. ----
class RoundDown : public Discount {
    long long step;

public:
    explicit RoundDown(long long step) : step(step) {}
    long long amountOff(long long total) const override { return total % step; }
};

int main() {
    int q;
    cin >> q;
    Bill bill;
    while (q--) {
        string name;
        long long a, b;
        cin >> name;
        if (name == "new") bill = Bill();
        else if (name == "item") { cin >> a >> b; bill.addItem(a, b); }
        else if (name == "flat") { cin >> a >> b; bill.addDiscount(make_shared<FlatOff>(a, b)); }
        else if (name == "percent") { cin >> a >> b; bill.addDiscount(make_shared<PercentOff>(a, b)); }
        else if (name == "round") { cin >> a; bill.addDiscount(make_shared<RoundDown>(a)); }
        else cout << (name == "total" ? bill.total() : bill.payable()) << "\n";
    }
}
