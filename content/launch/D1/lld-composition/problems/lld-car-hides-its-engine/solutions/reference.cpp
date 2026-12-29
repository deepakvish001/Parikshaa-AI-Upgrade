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
    long long perKm;
    bool running = false;

public:
    explicit PetrolEngine(long long perKm) : perKm(perKm) {}
    void start() override { running = true; }
    void stop() override { running = false; }
    bool isRunning() const override { return running; }
    long long pull(long long km, int gear) override { return km * perKm * (gear == 1 ? 2 : 1); }
};

class Gearbox {
    int top, now = 0;

public:
    explicit Gearbox(int top) : top(top) {}
    int gear() const { return now; }
    bool up() {
        if (now == top) return false;
        now++;
        return true;
    }
    bool down() {
        if (now == 0) return false;
        now--;
        return true;
    }
    void neutral() { now = 0; }
};

class Car {
    shared_ptr<Engine> engine;
    Gearbox gearbox;
    long long fuel = 0;

public:
    Car(shared_ptr<Engine> engine, int top) : engine(move(engine)), gearbox(top) {}
    bool start() {
        if (isRunning() || gear() != 0) return false;
        engine->start();
        return true;
    }
    bool stop() {
        if (!isRunning()) return false;
        engine->stop();
        gearbox.neutral();
        return true;
    }
    bool shiftUp() { return isRunning() && gearbox.up(); }
    bool shiftDown() { return gearbox.down(); }
    long long drive(long long km) {
        if (!isRunning() || gear() == 0) return 0;
        long long used = engine->pull(km, gear());
        fuel += used;
        return used;
    }
    bool changeEngine(shared_ptr<Engine> other) {
        if (isRunning()) return false;
        engine = move(other);
        return true;
    }
    bool isRunning() const { return engine->isRunning(); }
    int gear() const { return gearbox.gear(); }
    long long fuelUsed() const { return fuel; }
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
