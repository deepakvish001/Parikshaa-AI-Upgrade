#include <bits/stdc++.h>
using namespace std;

struct Thermometer {
    virtual ~Thermometer() = default;
    virtual int read() = 0;
};

// The old device. It counts how often it is asked.
class FahrenheitProbe {
    int shown, count = 0;

public:
    explicit FahrenheitProbe(int shown) : shown(shown) {}
    int readFahrenheit() {
        count++;
        return shown;
    }
    void show(int value) { shown = value; }
    int asked() const { return count; }
};

class ProbeAdapter : public Thermometer {
    shared_ptr<FahrenheitProbe> probe;

public:
    explicit ProbeAdapter(shared_ptr<FahrenheitProbe> probe) : probe(move(probe)) {}
    int read() override { return (probe->readFahrenheit() - 32) * 5 / 9; }
};

class HeatAlarm {
    shared_ptr<Thermometer> thermometer;
    int limit;

public:
    HeatAlarm(shared_ptr<Thermometer> thermometer, int limit) : thermometer(move(thermometer)), limit(limit) {}
    bool tooHot() { return thermometer->read() > limit; }
};

// ---- The program around your classes. ----
struct CelsiusMeter : Thermometer {
    int shown, asked = 0;
    explicit CelsiusMeter(int shown) : shown(shown) {}
    int read() override {
        asked++;
        return shown;
    }
};

int main() {
    int q, v;
    cin >> q;
    shared_ptr<FahrenheitProbe> probe;  // one of these two is the current device
    shared_ptr<CelsiusMeter> meter;
    shared_ptr<Thermometer> thermometer;
    unique_ptr<HeatAlarm> alarm;
    while (q--) {
        string name;
        cin >> name;
        if (name == "probe") {
            cin >> v;
            probe = make_shared<FahrenheitProbe>(v);
            thermometer = make_shared<ProbeAdapter>(probe);
        } else if (name == "meter") {
            cin >> v;
            probe = nullptr;
            meter = make_shared<CelsiusMeter>(v);
            thermometer = meter;
        } else if (name == "show") {
            cin >> v;
            if (probe) probe->show(v);
            else meter->shown = v;
        } else if (name == "watch") {
            cin >> v;
            alarm = make_unique<HeatAlarm>(thermometer, v);
        } else if (name == "read") cout << thermometer->read() << "\n";
        else if (name == "check") cout << (alarm->tooHot() ? "yes" : "no") << "\n";
        else cout << (probe ? probe->asked() : meter->asked) << "\n";
    }
}
