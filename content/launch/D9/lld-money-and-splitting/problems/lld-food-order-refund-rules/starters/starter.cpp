#include <bits/stdc++.h>
using namespace std;

struct DeliveryFee {
    virtual ~DeliveryFee() = default;
    virtual long long fee(long long food, long long km) const = 0;
};

struct RefundRule {
    virtual ~RefundRule() = default;
    virtual long long refund(const string& stage, long long food, long long fee) const = 0;
};

class DistanceFee : public DeliveryFee {
public:
    DistanceFee(long long perKm, long long freeFrom) {} // TODO
    long long fee(long long food, long long km) const override { return 0; }
};

class StageRefund : public RefundRule {
public:
    explicit StageRefund(long long percent) {}
    long long refund(const string& stage, long long food, long long fee) const override { return 0; }
};

class Restaurant {
public:
    Restaurant(string name, long long km) {}
    void setDish(const string& dish, long long price) {}
    bool removeDish(const string& dish) { return false; }
};

class FoodApp {
public:
    FoodApp(shared_ptr<DeliveryFee> fee, shared_ptr<RefundRule> rule) {}
    bool addRestaurant(shared_ptr<Restaurant> restaurant) { return false; }
    bool addRider(const string& name) { return false; }
    void setFee(shared_ptr<DeliveryFee> fee) {}
    void setRule(shared_ptr<RefundRule> rule) {}
    string addToCart(const string& customer, const string& restaurant, const string& dish, long long quantity) { return ""; }
    long long cartTotal(const string& customer) { return 0; }
    void clearCart(const string& customer) {}
    int place(const string& customer) { return 0; }
    bool cook(int id) { return false; }
    string pickUp(int id) { return ""; }
    bool deliver(int id) { return false; }
    long long cancel(int id) { return 0; }
    string status(int id) { return ""; }
    long long bill(int id) { return 0; }
    long long earned() { return 0; }
};

// ---- The program around your classes. ----
class FlatFee : public DeliveryFee {
    long long rupees;

public:
    explicit FlatFee(long long rupees) : rupees(rupees) {}
    long long fee(long long, long long) const override { return rupees; }
};

class KindRefund : public RefundRule {
    long long extra;

public:
    explicit KindRefund(long long extra) : extra(extra) {}
    long long refund(const string&, long long food, long long fee) const override { return food + fee + extra; }
};

string word(bool done) { return done ? "ok" : "no"; }

int main() {
    long long q, perKm, freeFrom, percent;
    cin >> q >> perKm >> freeFrom >> percent;
    FoodApp app(make_shared<DistanceFee>(perKm, freeFrom), make_shared<StageRefund>(percent));
    map<string, shared_ptr<Restaurant>> places;
    while (q--) {
        string name, a, b, c;
        long long x;
        cin >> name;
        if (name == "restaurant") {
            cin >> a >> x;
            auto place = make_shared<Restaurant>(a, x);
            places.emplace(a, place);
            cout << word(app.addRestaurant(place)) << "\n";
        } else if (name == "rider") { cin >> a; cout << word(app.addRider(a)) << "\n"; }
        else if (name == "dish") { cin >> a >> b >> x; places.at(a)->setDish(b, x); }
        else if (name == "undish") { cin >> a >> b; cout << word(places.at(a)->removeDish(b)) << "\n"; }
        else if (name == "add") { cin >> a >> b >> c >> x; cout << app.addToCart(a, b, c, x) << "\n"; }
        else if (name == "total") { cin >> a; cout << app.cartTotal(a) << "\n"; }
        else if (name == "clear") { cin >> a; app.clearCart(a); }
        else if (name == "place") { cin >> a; cout << app.place(a) << "\n"; }
        else if (name == "flatfee") { cin >> x; app.setFee(make_shared<FlatFee>(x)); }
        else if (name == "rule") { cin >> x; app.setRule(make_shared<StageRefund>(x)); }
        else if (name == "kind") { cin >> x; app.setRule(make_shared<KindRefund>(x)); }
        else if (name == "earned") cout << app.earned() << "\n";
        else {
            cin >> x;
            if (name == "cook") cout << word(app.cook(x)) << "\n";
            else if (name == "pickup") cout << app.pickUp(x) << "\n";
            else if (name == "deliver") cout << word(app.deliver(x)) << "\n";
            else if (name == "cancel") cout << app.cancel(x) << "\n";
            else if (name == "status") cout << app.status(x) << "\n";
            else cout << app.bill(x) << "\n";
        }
    }
}
