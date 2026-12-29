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

class Bus : public Vehicle, public Seats {
public:
    Bus(string name, int seats) {} // TODO
    string name() const override { return ""; }
    int board(int people) override { return 0; }
};

class Truck : public Vehicle, public Cargo {
public:
    Truck(string name, int kilos) {}
    string name() const override { return ""; }
    int load(int kilos) override { return 0; }
};

class Van : public Vehicle, public Seats, public Cargo, public Charges {
public:
    Van(string name, int places, int units) {}
    string name() const override { return ""; }
    int board(int people) override { return 0; }
    int load(int kilos) override { return 0; }
    int charge(int units) override { return 0; }
};

class Hub {
public:
    bool arrive(shared_ptr<Vehicle> vehicle) { return false; }
    bool leave(const string& name) { return false; }
    int seatPeople(int n) { return n; }
    int loadGoods(int n) { return n; }
    int givePower(int n) { return n; }
    vector<string> whoCan(const string& what) const { return {}; }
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
