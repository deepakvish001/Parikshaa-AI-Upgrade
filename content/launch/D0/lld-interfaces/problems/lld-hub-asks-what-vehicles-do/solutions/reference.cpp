#include <bits/stdc++.h>
using namespace std;

struct Vehicle {
    virtual ~Vehicle() = default;
    virtual string name() const = 0;
};

struct Seats {
    virtual ~Seats() = default;
    virtual int board(int people) = 0;
};

struct Cargo {
    virtual ~Cargo() = default;
    virtual int load(int kilos) = 0;
};

struct Charges {
    virtual ~Charges() = default;
    virtual int charge(int units) = 0;
};

int takeUpTo(int offered, int& room) {
    int took = min(offered, room);
    room -= took;
    return took;
}

class Bus : public Vehicle, public Seats {
    string label;
    int seats;

public:
    Bus(string name, int seats) : label(name), seats(seats) {}
    string name() const override { return label; }
    int board(int people) override { return takeUpTo(people, seats); }
};

class Truck : public Vehicle, public Cargo {
    string label;
    int room;

public:
    Truck(string name, int kilos) : label(name), room(kilos) {}
    string name() const override { return label; }
    int load(int kilos) override { return takeUpTo(kilos, room); }
};

class Van : public Vehicle, public Seats, public Cargo, public Charges {
    static constexpr int perPlace = 20;
    string label;
    int places, need;

public:
    Van(string name, int places, int units) : label(name), places(places), need(units) {}
    string name() const override { return label; }
    int board(int people) override { return takeUpTo(people, places); }
    int load(int kilos) override {
        int took = min(kilos, places * perPlace);
        places -= (took + perPlace - 1) / perPlace;
        return took;
    }
    int charge(int units) override { return takeUpTo(units, need); }
};

class Hub {
    vector<shared_ptr<Vehicle>> vehicles;

    template <class Kind, class Offer>
    int share(int left, Offer offer) {
        for (auto& vehicle : vehicles) {
            if (left == 0) break;
            if (auto able = dynamic_cast<Kind*>(vehicle.get())) left -= offer(*able, left);
        }
        return left;
    }

public:
    bool arrive(shared_ptr<Vehicle> vehicle) {
        for (auto& here : vehicles) if (here->name() == vehicle->name()) return false;
        vehicles.push_back(move(vehicle));
        return true;
    }
    bool leave(const string& name) {
        for (auto it = vehicles.begin(); it != vehicles.end(); ++it)
            if ((*it)->name() == name) {
                vehicles.erase(it);
                return true;
            }
        return false;
    }
    int seatPeople(int n) { return share<Seats>(n, [](Seats& v, int left) { return v.board(left); }); }
    int loadGoods(int n) { return share<Cargo>(n, [](Cargo& v, int left) { return v.load(left); }); }
    int givePower(int n) { return share<Charges>(n, [](Charges& v, int left) { return v.charge(left); }); }
    vector<string> whoCan(const string& what) const {
        vector<string> names;
        for (const auto& vehicle : vehicles) {
            Vehicle* v = vehicle.get();
            bool can = what == "board"  ? dynamic_cast<Seats*>(v) != nullptr
                       : what == "load" ? dynamic_cast<Cargo*>(v) != nullptr
                                        : dynamic_cast<Charges*>(v) != nullptr;
            if (can) names.push_back(v->name());
        }
        return names;
    }
};

// ---- The program around your classes. ----
class Boat : public Vehicle, public Seats, public Charges {
    string label;
    int free, need;

public:
    inline static int asked = 0;
    Boat(string name, int seats, int units) : label(name), free(seats), need(units) {}
    string name() const override { return label; }
    int board(int people) override {
        asked++;
        int took = min(people, free) / 2 * 2;
        free -= took;
        return took;
    }
    int charge(int units) override {
        asked++;
        int took = min(units, need);
        need -= took;
        return took;
    }
};

class Cycle : public Vehicle {
    string label;

public:
    explicit Cycle(string name) : label(name) {}
    string name() const override { return label; }
};

int main() {
    int q, a, b;
    cin >> q;
    Hub hub;
    map<string, shared_ptr<Vehicle>> made;
    while (q--) {
        string word, name;
        cin >> word;
        if (word == "new") hub = Hub();
        else if (word == "asked") cout << Boat::asked << "\n";
        else if (word == "people") { cin >> a; cout << hub.seatPeople(a) << "\n"; }
        else if (word == "goods") { cin >> a; cout << hub.loadGoods(a) << "\n"; }
        else if (word == "power") { cin >> a; cout << hub.givePower(a) << "\n"; }
        else {
            cin >> name;
            if (word == "bus") { cin >> a; made[name] = make_shared<Bus>(name, a); }
            else if (word == "truck") { cin >> a; made[name] = make_shared<Truck>(name, a); }
            else if (word == "van") { cin >> a >> b; made[name] = make_shared<Van>(name, a, b); }
            else if (word == "boat") { cin >> a >> b; made[name] = make_shared<Boat>(name, a, b); }
            else if (word == "cycle") made[name] = make_shared<Cycle>(name);
            else if (word == "arrive") cout << (hub.arrive(made[name]) ? "in" : "already") << "\n";
            else if (word == "leave") cout << (hub.leave(name) ? "left" : "absent") << "\n";
            else {
                string line;
                for (const auto& n : hub.whoCan(name)) line += (line.empty() ? "" : " ") + n;
                cout << (line.empty() ? "-" : line) << "\n";
            }
        }
    }
}
