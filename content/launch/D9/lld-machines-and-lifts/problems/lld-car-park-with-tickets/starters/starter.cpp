#include <bits/stdc++.h>
using namespace std;

struct FeeRule {
    virtual ~FeeRule() = default;
    virtual int fee(const string& size, int minutes) const = 0;
};

class HourlyFee : public FeeRule {
public:
    HourlyFee(int freeMinutes, const map<string, int>& rates) {} // TODO
    int fee(const string& size, int minutes) const override { return 0; }
};

class CarPark {
public:
    explicit CarPark(shared_ptr<FeeRule> feeRule) {}
    int addLevel(int bikes, int cars, int trucks) { return 0; }
    bool closeLevel(int level) { return false; }
    bool openLevel(int level) { return false; }
    void setFeeRule(shared_ptr<FeeRule> rule) {}
    int park(const string& plate, const string& size, int minute) { return 0; }
    int leave(int ticket, int minute) { return 0; }
    string where(const string& plate) const { return ""; }
    int free(const string& size) const { return 0; }
};

// ---- The program around your classes. ----
class FlatFee : public FeeRule {
    int amount;

public:
    explicit FlatFee(int amount) : amount(amount) {}
    int fee(const string&, int) const override { return amount; }
};

int main() {
    int q;
    cin >> q;
    map<string, int> rates{{"bike", 10}, {"car", 20}, {"truck", 50}};
    map<string, unique_ptr<CarPark>> parks;
    CarPark* cp = nullptr;
    while (q--) {
        string name, s, t;
        int a, b, c;
        cin >> name;
        if (name == "at") {
            cin >> s;
            if (!parks.count(s)) parks[s] = make_unique<CarPark>(make_shared<HourlyFee>(0, rates));
            cp = parks[s].get();
        }
        else if (name == "rates") cin >> rates["bike"] >> rates["car"] >> rates["truck"];
        else if (name == "hourly") { cin >> a; cp->setFeeRule(make_shared<HourlyFee>(a, rates)); }
        else if (name == "flat") { cin >> a; cp->setFeeRule(make_shared<FlatFee>(a)); }
        else if (name == "level") { cin >> a >> b >> c; cout << cp->addLevel(a, b, c) << "\n"; }
        else if (name == "close") { cin >> a; cout << (cp->closeLevel(a) ? "yes\n" : "no\n"); }
        else if (name == "open") { cin >> a; cout << (cp->openLevel(a) ? "yes\n" : "no\n"); }
        else if (name == "park") { cin >> s >> t >> a; cout << cp->park(s, t, a) << "\n"; }
        else if (name == "leave") { cin >> a >> b; cout << cp->leave(a, b) << "\n"; }
        else if (name == "where") { cin >> s; cout << cp->where(s) << "\n"; }
        else { cin >> s; cout << cp->free(s) << "\n"; }
    }
}
