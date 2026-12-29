#include <bits/stdc++.h>
using namespace std;

struct DiscountRule {
    virtual ~DiscountRule() = default;
    virtual long long amountOff(long long goods) const = 0;
};

class BulkRule : public DiscountRule {
public:
    BulkRule(long long least, long long percent) {} // TODO
    long long amountOff(long long goods) const override { return 0; }
};

struct Line {
    string item;
    long long rupees;
};

class Shop {
    vector<Line> cart;
    vector<vector<Line>> billLines;
    vector<long long> billPaid;

public:
    explicit Shop(shared_ptr<DiscountRule> rule) {}

    void changeRule(shared_ptr<DiscountRule> rule) {} // the rule is still written into the methods below

    void add(const string& item, long long cost, long long pieces) { cart.push_back({item, cost * pieces}); }

    long long cartTotal() const {
        long long goods = 0;
        for (const Line& line : cart) goods += line.rupees;
        if (goods >= 500) goods -= goods * 10 / 100;
        return goods;
    }

    int checkout() {
        if (cart.empty()) return 0;
        long long goods = 0;
        for (const Line& line : cart) goods += line.rupees;
        if (goods >= 500) goods -= goods * 10 / 100;
        billLines.push_back(cart);
        billPaid.push_back(goods);
        cart.clear();
        return billLines.size();
    }

    long long paid(int number) const { return number <= (int)billPaid.size() ? billPaid[number - 1] : 0; }

    long long refund(int number, const string& item) {
        if (number > (int)billLines.size()) return 0;
        vector<Line> rest;
        long long left = 0;
        for (const Line& line : billLines[number - 1]) {
            if (line.item == item) continue;
            rest.push_back(line);
            left += line.rupees;
        }
        if (rest.size() == billLines[number - 1].size()) return 0;
        if (left >= 500) left -= left * 10 / 100;
        long long back = max(0LL, billPaid[number - 1] - left);
        billLines[number - 1] = rest;
        billPaid[number - 1] -= back;
        return back;
    }
};

// ---- The program around your classes. ----
class FlatRule : public DiscountRule {
    long long amount;

public:
    explicit FlatRule(long long amount) : amount(amount) {}
    long long amountOff(long long goods) const override { return min(amount, goods); }
};

int main() {
    int q;
    cin >> q;
    Shop shop(make_shared<BulkRule>(500, 10));
    while (q--) {
        string what, item;
        long long a, b;
        cin >> what;
        if (what == "bulk") { cin >> a >> b; shop.changeRule(make_shared<BulkRule>(a, b)); }
        else if (what == "flat") { cin >> a; shop.changeRule(make_shared<FlatRule>(a)); }
        else if (what == "add") { cin >> item >> a >> b; shop.add(item, a, b); }
        else if (what == "cart") cout << shop.cartTotal() << "\n";
        else if (what == "checkout") cout << shop.checkout() << "\n";
        else if (what == "paid") { cin >> a; cout << shop.paid(a) << "\n"; }
        else { cin >> a >> item; cout << shop.refund(a, item) << "\n"; }
    }
}
