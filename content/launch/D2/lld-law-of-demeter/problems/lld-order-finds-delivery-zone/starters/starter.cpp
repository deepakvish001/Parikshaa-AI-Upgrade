#include <bits/stdc++.h>
using namespace std;

struct Zoned {
    virtual ~Zoned() = default;
    virtual int zone() const = 0;
};

class City : public Zoned {
    int number;

public:
    explicit City(int zone) : number(zone) {}
    void setZone(int zone) { number = zone; }
    int zone() const override { return number; }
};

class CityHome : public Zoned {
public:
    shared_ptr<City> city;
    explicit CityHome(shared_ptr<City> city) : city(move(city)) {}
    int zone() const override { return 0; } // TODO
};

class Customer : public Zoned {
public:
    shared_ptr<Zoned> home;
    void moveTo(shared_ptr<Zoned> next) { home = move(next); }
    int zone() const override { return 0; }
};

class Order {
    shared_ptr<Zoned> buyer;
    int price;

public:
    Order(shared_ptr<Zoned> buyer, int price) : buyer(move(buyer)), price(price) {}
    int zone() const {
        auto customer = dynamic_pointer_cast<Customer>(buyer);
        if (!customer) return 0;
        auto home = dynamic_pointer_cast<CityHome>(customer->home);
        if (!home) return 0;
        return home->city->zone();
    }

    int fee() const {
        int now = zone();
        if (now == 0) return -1;
        return price >= 1000 && now <= 2 ? 0 : 30 * now;
    }

    bool ship() { return false; }
};

// ---- The program around your classes. ----
class Village : public Zoned {
    int number;

public:
    explicit Village(int number) : number(number) {}
    int zone() const override { return number; }
};

struct Counter : public Zoned {
    int zone() const override { return 1; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<City>> cities;
    map<string, shared_ptr<Customer>> customers;
    map<string, shared_ptr<Order>> orders;
    while (q--) {
        string name, id, other;
        int a;
        cin >> name >> id;
        if (name == "city") { cin >> a; cities[id] = make_shared<City>(a); }
        else if (name == "rezone") { cin >> a; cities[id]->setZone(a); }
        else if (name == "customer") customers[id] = make_shared<Customer>();
        else if (name == "home") { cin >> other; customers[id]->moveTo(make_shared<CityHome>(cities[other])); }
        else if (name == "village") { cin >> a; customers[id]->moveTo(make_shared<Village>(a)); }
        else if (name == "order") { cin >> other >> a; orders[id] = make_shared<Order>(customers[other], a); }
        else if (name == "counter") { cin >> a; orders[id] = make_shared<Order>(make_shared<Counter>(), a); }
        else if (name == "ask") cout << orders[id]->zone() << " " << orders[id]->fee() << "\n";
        else cout << (orders[id]->ship() ? "yes" : "no") << "\n";
    }
}
