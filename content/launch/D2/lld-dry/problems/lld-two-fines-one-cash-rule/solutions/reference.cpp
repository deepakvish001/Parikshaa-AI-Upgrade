#include <bits/stdc++.h>
using namespace std;

struct CashRule {
    virtual ~CashRule() = default;
    virtual int payable(int amount) = 0;
};

class RoundUp : public CashRule {
    int step;

public:
    explicit RoundUp(int step) : step(step) {}
    void setStep(int next) { step = next; }
    int payable(int amount) override { return (amount + step - 1) / step * step; }
};

class LibraryDesk {
    shared_ptr<CashRule> cash;
    int rate = 2;

public:
    explicit LibraryDesk(shared_ptr<CashRule> cash) : cash(move(cash)) {}
    void setRate(int next) { rate = next; }
    int fine(int days) const {
        int amount = max(0, days - 3) * rate;
        if (days > 14) amount += 50;
        return cash->payable(amount);
    }
};

class MessDesk {
    shared_ptr<CashRule> cash;
    int freeDays = 3;

public:
    explicit MessDesk(shared_ptr<CashRule> cash) : cash(move(cash)) {}
    void setFreeDays(int days) { freeDays = days; }
    int fine(int days) const {
        int amount = min(60, max(0, days - freeDays) * 2);
        return cash->payable(amount);
    }
};

// ---- The program around your classes. ----
struct Counter : CashRule {
    shared_ptr<CashRule> inner;
    int asked = 0;

    explicit Counter(shared_ptr<CashRule> inner) : inner(move(inner)) {}
    int payable(int amount) override {
        asked++;
        return inner->payable(amount);
    }
};

struct Hostel {
    shared_ptr<RoundUp> round = make_shared<RoundUp>(5);
    shared_ptr<Counter> cash = make_shared<Counter>(round);
    LibraryDesk library{cash};
    MessDesk mess{cash};
};

int main() {
    int q;
    cin >> q;
    map<string, Hostel> hostels;
    Hostel* here = &hostels["main"];
    while (q--) {
        string what, name;
        int n;
        cin >> what;
        if (what == "hostel") {
            cin >> name;
            here = &hostels[name];
        } else if (what == "asked") {
            cout << here->cash->asked << "\n";
        } else {
            cin >> n;
            if (what == "step") here->round->setStep(n);
            else if (what == "rate") here->library.setRate(n);
            else if (what == "free") here->mess.setFreeDays(n);
            else cout << (what == "library" ? here->library.fine(n) : here->mess.fine(n)) << "\n";
        }
    }
}
