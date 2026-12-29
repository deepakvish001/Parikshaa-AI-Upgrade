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
    long long perKm, freeFrom;

public:
    DistanceFee(long long perKm, long long freeFrom) : perKm(perKm), freeFrom(freeFrom) {}
    long long fee(long long food, long long km) const override { return food >= freeFrom ? 0 : km * perKm; }
};

class StageRefund : public RefundRule {
    long long percent;

public:
    explicit StageRefund(long long percent) : percent(percent) {}
    long long refund(const string& stage, long long food, long long fee) const override {
        if (stage == "placed") return food + fee;
        return stage == "cooking" ? fee + food * percent / 100 : 0;
    }
};

class Restaurant {
    map<string, long long> menu;

public:
    const string name;
    const long long km;

    Restaurant(string name, long long km) : name(move(name)), km(km) {}
    void setDish(const string& dish, long long price) { menu[dish] = price; }
    bool removeDish(const string& dish) { return menu.erase(dish) > 0; }
    bool has(const string& dish) const { return menu.count(dish) > 0; }
    long long price(const string& dish) const { return has(dish) ? menu.at(dish) : 0; }
};

class Cart {
    map<string, long long> quantities;

public:
    const shared_ptr<Restaurant> restaurant;

    explicit Cart(shared_ptr<Restaurant> from) : restaurant(move(from)) {}
    void add(const string& dish, long long quantity) { quantities[dish] += quantity; }
    long long total() const {
        long long sum = 0;
        for (const auto& [dish, n] : quantities) sum += restaurant->price(dish) * n;
        return sum;
    }
    bool canBePlaced() const {
        return all_of(quantities.begin(), quantities.end(), [&](const auto& line) { return restaurant->has(line.first); });
    }
};

class Order {
    long long food, fee;
    shared_ptr<RefundRule> rule;

public:
    string stage = "placed";
    string rider;
    long long refunded = 0;

    Order(long long food, long long fee, shared_ptr<RefundRule> rule) : food(food), fee(fee), rule(move(rule)) {}
    long long bill() const { return food + fee; }
    bool advance(const string& before, const string& after) {
        if (stage != before) return false;
        stage = after;
        return true;
    }
    long long cancel() {
        if (stage == "delivered" || stage == "cancelled") return -1;
        refunded = min(bill(), rule->refund(stage, food, fee));
        stage = "cancelled";
        return refunded;
    }
};

class FoodApp {
    shared_ptr<DeliveryFee> fee;
    shared_ptr<RefundRule> rule;
    map<string, shared_ptr<Restaurant>> restaurants;
    map<string, Cart> carts;
    vector<Order> orders;
    set<string> riders;
    queue<string> idle;

    Order* order(int id) { return 1 <= id && id <= (int)orders.size() ? &orders[id - 1] : nullptr; }
    void release(Order& o) {
        if (!o.rider.empty()) idle.push(o.rider);
        o.rider.clear();
    }

public:
    FoodApp(shared_ptr<DeliveryFee> fee, shared_ptr<RefundRule> rule) : fee(move(fee)), rule(move(rule)) {}
    bool addRestaurant(shared_ptr<Restaurant> r) { return restaurants.emplace(r->name, r).second; }
    bool addRider(const string& name) {
        if (!riders.insert(name).second) return false;
        idle.push(name);
        return true;
    }
    void setFee(shared_ptr<DeliveryFee> next) { fee = move(next); }
    void setRule(shared_ptr<RefundRule> next) { rule = move(next); }

    string addToCart(const string& customer, const string& restaurant, const string& dish, long long quantity) {
        auto found = restaurants.find(restaurant);
        if (found == restaurants.end() || !found->second->has(dish)) return "no_dish";
        Cart& cart = carts.try_emplace(customer, found->second).first->second;
        if (cart.restaurant != found->second) return "other_restaurant";
        cart.add(dish, quantity);
        return "ok";
    }
    long long cartTotal(const string& customer) { return carts.count(customer) ? carts.at(customer).total() : 0; }
    void clearCart(const string& customer) { carts.erase(customer); }
    int place(const string& customer) {
        auto found = carts.find(customer);
        if (found == carts.end() || !found->second.canBePlaced()) return 0;
        long long food = found->second.total();
        orders.emplace_back(food, fee->fee(food, found->second.restaurant->km), rule);
        clearCart(customer);
        return orders.size();
    }
    bool cook(int id) {
        Order* o = order(id);
        return o && o->advance("placed", "cooking");
    }
    string pickUp(int id) {
        Order* o = order(id);
        if (!o || idle.empty() || !o->advance("cooking", "onway")) return "-";
        o->rider = idle.front();
        idle.pop();
        return o->rider;
    }
    bool deliver(int id) {
        Order* o = order(id);
        if (!o || !o->advance("onway", "delivered")) return false;
        release(*o);
        return true;
    }
    long long cancel(int id) {
        Order* o = order(id);
        if (!o) return -1;
        long long back = o->cancel();
        release(*o);
        return back;
    }
    string status(int id) { return order(id) ? order(id)->stage : "unknown"; }
    long long bill(int id) { return order(id) ? order(id)->bill() : 0; }
    long long earned() {
        long long sum = 0;
        for (const Order& o : orders) sum += o.bill() - o.refunded;
        return sum;
    }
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
