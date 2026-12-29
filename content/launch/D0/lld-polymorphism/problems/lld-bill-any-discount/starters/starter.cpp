#include <bits/stdc++.h>
using namespace std;

struct Discount {
    virtual ~Discount() = default;
    virtual long long amountOff(long long total) const = 0;
};

class FlatOff : public Discount {
public:
    FlatOff(long long amount, long long least) {} // TODO
    long long amountOff(long long total) const override { return 0; }
};

class PercentOff : public Discount {
public:
    PercentOff(long long percent, long long cap) {} // TODO
    long long amountOff(long long total) const override { return 0; }
};

class Bill {
public:
    void addItem(long long price, long long quantity) {} // TODO
    void addDiscount(shared_ptr<Discount> discount) {}
    long long total() const { return 0; }
    long long payable() const { return 0; }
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
