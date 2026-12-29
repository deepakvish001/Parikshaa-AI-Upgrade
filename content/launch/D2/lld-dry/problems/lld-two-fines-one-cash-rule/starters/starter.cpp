#include <bits/stdc++.h>
using namespace std;

struct CashRule {
    virtual ~CashRule() = default;
    virtual int payable(int amount) = 0;
};

class RoundUp : public CashRule {
public:
    explicit RoundUp(int step) {} // TODO
    void setStep(int step) {}
    int payable(int amount) override { return 0; }
};

// 3 days free, then 2 rupees a day: used by the library and the mess.
struct LateFee {
    int amount(int days) const { return max(0, days - 3) * 2; }
};

class LibraryDesk {
    LateFee fee;

public:
    explicit LibraryDesk(shared_ptr<CashRule> cash) {}
    void setRate(int rate) {}
    int fine(int days) const {
        int amount = fee.amount(days);
        return (amount + 4) / 5 * 5;
    }
};

class MessDesk {
    LateFee fee;

public:
    explicit MessDesk(shared_ptr<CashRule> cash) {}
    void setFreeDays(int days) {}
    int fine(int days) const {
        int amount = fee.amount(days);
        return (amount + 4) / 5 * 5;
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
