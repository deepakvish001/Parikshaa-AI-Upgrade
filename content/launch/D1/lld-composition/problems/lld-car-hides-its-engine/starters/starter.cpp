#include <bits/stdc++.h>
using namespace std;

struct Engine {
    virtual ~Engine() = default;
    virtual void start() = 0;
    virtual void stop() = 0;
    virtual bool isRunning() const = 0;
    virtual long long pull(long long km, int gear) = 0;
};

class PetrolEngine : public Engine {
public:
    explicit PetrolEngine(long long perKm) {} // TODO
    void start() override {}
    void stop() override {}
    bool isRunning() const override { return false; }
    long long pull(long long km, int gear) override { return 0; }
};

class Gearbox {
public:
    explicit Gearbox(int top) {}
    int gear() const { return 0; }
    bool up() { return false; }
    bool down() { return false; }
    void neutral() {}
};

class Car {
public:
    Car(shared_ptr<Engine> engine, int top) {}
    bool start() { return false; }
    bool stop() { return false; }
    bool shiftUp() { return false; }
    bool shiftDown() { return false; }
    long long drive(long long km) { return 0; }
    bool changeEngine(shared_ptr<Engine> engine) { return false; }
    bool isRunning() const { return false; }
    int gear() const { return 0; }
    long long fuelUsed() const { return 0; }
};

// ---- The program around your classes. ----
class BatteryEngine : public Engine {
    long long full, left = 0;

public:
    explicit BatteryEngine(long long km) : full(km) {}
    void start() override { left = full; }
    void stop() override { left = 0; }
    bool isRunning() const override { return left > 0; }
    long long pull(long long km, int gear) override {
        left -= km;
        return km;
    }
};

class Watched : public Engine {
    unique_ptr<Engine> engine;

public:
    int starts = 0, stops = 0, pulls = 0;
    Watched(const string& kind, long long n) {
        if (kind == "petrol") engine = make_unique<PetrolEngine>(n);
        else engine = make_unique<BatteryEngine>(n);
    }

    void start() override { starts++; engine->start(); }
    void stop() override { stops++; engine->stop(); }
    bool isRunning() const override { return engine->isRunning(); }
    long long pull(long long km, int gear) override { pulls++; return engine->pull(km, gear); }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Car>> cars;
    map<string, shared_ptr<Watched>> engines;
    while (q--) {
        string name, c, kind;
        long long n;
        cin >> name >> c;
        auto car = cars[c];
        bool done;
        if (name == "car") {
            int top;
            cin >> kind >> n >> top;
            engines[c] = make_shared<Watched>(kind, n);
            cars[c] = make_shared<Car>(engines[c], top);
            continue;
        }
        if (name == "drive") { cin >> n; cout << car->drive(n) << "\n"; continue; }
        if (name == "state") {
            cout << (car->isRunning() ? "on " : "off ") << car->gear() << " " << car->fuelUsed() << "\n";
            continue;
        }
        if (name == "calls") {
            auto e = engines[c];
            cout << e->starts << " " << e->stops << " " << e->pulls << "\n";
            continue;
        }
        if (name == "swap") {
            cin >> kind >> n;
            auto other = make_shared<Watched>(kind, n);
            done = car->changeEngine(other);
            if (done) engines[c] = other;
        } else if (name == "start") done = car->start();
        else if (name == "stop") done = car->stop();
        else if (name == "up") done = car->shiftUp();
        else done = car->shiftDown();
        cout << (done ? "yes" : "no") << "\n";
    }
}
