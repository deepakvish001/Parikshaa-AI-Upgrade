#include <bits/stdc++.h>
using namespace std;

struct Carrier {
    virtual ~Carrier() = default;
    virtual int capacity() const = 0;
    virtual void load(int kg) = 0;
    virtual long long travel(int km) = 0;
    virtual void unload() = 0;
};

// TODO: write the carriers Truck, Boat and Plane, each a Carrier

class Dispatch {
public:
    virtual ~Dispatch() = default;
    virtual unique_ptr<Carrier> createCarrier() = 0;
    long long send(int kg, int km) { return 0; }
    int orders() const { return 0; }
    long long spent() const { return 0; }
};

class RoadDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return nullptr; }
};

class WaterDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return nullptr; }
};

class AirDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return nullptr; }
};

// ---- The program around your classes. ----
string calls;

void note(const string& word) { calls += (calls.empty() ? "" : " ") + word; }

class Drone : public Carrier {
public:
    int capacity() const override { return 500; }
    void load(int kg) override { note("load-" + to_string(kg)); }
    long long travel(int km) override {
        note("go-" + to_string(km));
        return km;
    }

    void unload() override { note("unload"); }
};

class DroneDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override {
        note("make");
        return make_unique<Drone>();
    }
};

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Dispatch>> ways;
    ways["road"] = make_unique<RoadDispatch>();
    ways["water"] = make_unique<WaterDispatch>();
    ways["air"] = make_unique<AirDispatch>();
    ways["drone"] = make_unique<DroneDispatch>();
    while (q--) {
        string name, way;
        cin >> name;
        if (name == "log") {
            cout << (calls.empty() ? "-" : calls) << "\n";
            calls.clear();
            continue;
        }
        cin >> way;
        if (name == "send") {
            int kg, km;
            cin >> kg >> km;
            long long cost = ways[way]->send(kg, km);
            cout << (cost == -1 ? "refused" : to_string(cost)) << "\n";
        } else if (name == "orders") {
            cout << ways[way]->orders() << "\n";
        } else {
            cout << ways[way]->spent() << "\n";
        }
    }
}
