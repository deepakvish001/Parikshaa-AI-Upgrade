#include <bits/stdc++.h>
using namespace std;

struct TaxTable {
    virtual ~TaxTable() = default;
    virtual int rate(const string& category) const = 0;
};

class RateTable : public TaxTable {
public:
    void setRate(const string& category, int percent) {} // TODO
    int rate(const string& category) const override { return 0; }
};

class BillCalculator {
public:
    explicit BillCalculator(shared_ptr<TaxTable> table) {}
    bool add(const string& category, int price) { return false; }
    int tax() const { return 0; }
    int total() const { return 0; }
};

// ---- The program around your classes. ----
class HolidayTable : public TaxTable {
    shared_ptr<TaxTable> table;

public:
    explicit HolidayTable(shared_ptr<TaxTable> table) : table(move(table)) {}
    int rate(const string& category) const override {
        int full = table->rate(category);
        return full < 0 ? full : full / 2;
    }
};

int main() {
    int q;
    cin >> q;
    shared_ptr<RateTable> table;
    vector<BillCalculator> bills;
    auto fresh = [&] {
        table = make_shared<RateTable>();
        bills = {BillCalculator(table), BillCalculator(make_shared<HolidayTable>(table))};
    };

    fresh();
    while (q--) {
        string name, category;
        int c, x;
        cin >> name;
        if (name == "new") fresh();
        else if (name == "rate") { cin >> category >> x; table->setRate(category, x); }
        else {
            cin >> c;
            BillCalculator& bill = bills[c - 1];
            if (name == "add") { cin >> category >> x; cout << (bill.add(category, x) ? "yes" : "no") << "\n"; }
            else cout << (name == "tax" ? bill.tax() : bill.total()) << "\n";
        }
    }
}
