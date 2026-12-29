#include <bits/stdc++.h>
using namespace std;

struct Carrier {
    virtual ~Carrier() = default;
    virtual int capacity() const = 0;
    virtual void load(int kg) = 0;
    virtual long long travel(int km) = 0;
    virtual void unload() = 0;
};

class Truck : public Carrier {
public:
    int capacity() const override { return 1000; }
    void load(int) override {}
    long long travel(int km) override { return 20LL * km; }
    void unload() override {}
};

class Boat : public Carrier {
public:
    int capacity() const override { return 3000; }
    void load(int) override {}
    long long travel(int km) override { return 300 + 8LL * km; }
    void unload() override {}
};

class Plane : public Carrier {
    int onBoard = 0;

public:
    int capacity() const override { return 400; }
    void load(int kg) override { onBoard += kg; }
    long long travel(int km) override { return 15LL * km + 2LL * onBoard; }
    void unload() override { onBoard = 0; }
};

class Dispatch {
    static constexpr int PAPER = 50;
    int sent = 0;
    long long sum = 0;

public:
    virtual ~Dispatch() = default;
    virtual unique_ptr<Carrier> createCarrier() = 0;
    long long send(int kg, int km) {
        if (kg == 0) return -1;
        auto carrier = createCarrier();
        long long cost = PAPER;
        while (kg > 0) {
            int part = min(kg, carrier->capacity());
            carrier->load(part);
            cost += carrier->travel(km);
            carrier->unload();
            kg -= part;
        }
        sent++;
        sum += cost;
        return cost;
    }
    int orders() const { return sent; }
    long long spent() const { return sum; }
};

class RoadDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return make_unique<Truck>(); }
};

class WaterDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return make_unique<Boat>(); }
};

class AirDispatch : public Dispatch {
public:
    unique_ptr<Carrier> createCarrier() override { return make_unique<Plane>(); }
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
