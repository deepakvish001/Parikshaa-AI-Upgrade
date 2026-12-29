#include <bits/stdc++.h>
using namespace std;

struct DiscountRule {
    virtual ~DiscountRule() = default;
    virtual long long amountOff(long long goods) const = 0;
};

class BulkRule : public DiscountRule {
    long long least, percent;

public:
    BulkRule(long long least, long long percent) : least(least), percent(percent) {}
    long long amountOff(long long goods) const override { return goods >= least ? goods * percent / 100 : 0; }
};

struct Line {
    string item;
    long long rupees;
};

long long priceOf(const vector<Line>& lines, const DiscountRule& rule) {
    long long goods = 0;
    for (const Line& line : lines) goods += line.rupees;
    return goods - rule.amountOff(goods);
}

class Bill {
    vector<Line> lines;
    shared_ptr<DiscountRule> rule;
    long long left;

public:
    Bill(vector<Line> goods, shared_ptr<DiscountRule> rule)
        : lines(move(goods)), rule(move(rule)), left(priceOf(this->lines, *this->rule)) {}

    long long paid() const { return left; }

    long long refund(const string& item) {
        auto end = remove_if(lines.begin(), lines.end(), [&](const Line& line) { return line.item == item; });
        if (end == lines.end()) return 0;
        lines.erase(end, lines.end());
        long long back = max(0LL, left - priceOf(lines, *rule));
        left -= back;
        return back;
    }
};

class Shop {
    shared_ptr<DiscountRule> rule;
    vector<Line> cart;
    vector<Bill> bills;

public:
    explicit Shop(shared_ptr<DiscountRule> rule) : rule(move(rule)) {}
    void changeRule(shared_ptr<DiscountRule> next) { rule = move(next); }
    void add(const string& item, long long cost, long long pieces) { cart.push_back({item, cost * pieces}); }
    long long cartTotal() const { return priceOf(cart, *rule); }

    int checkout() {
        if (cart.empty()) return 0;
        bills.emplace_back(cart, rule);
        cart.clear();
        return bills.size();
    }

    long long paid(int number) const { return number <= (int)bills.size() ? bills[number - 1].paid() : 0; }

    long long refund(int number, const string& item) {
        return number <= (int)bills.size() ? bills[number - 1].refund(item) : 0;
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
