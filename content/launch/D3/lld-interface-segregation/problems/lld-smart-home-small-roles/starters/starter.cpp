#include <bits/stdc++.h>
using namespace std;

struct Readable {
    virtual ~Readable() = default;
    virtual int read() const = 0;
};

struct Switchable {
    virtual ~Switchable() = default;
    virtual void turnOn() = 0;
    virtual void turnOff() = 0;
    virtual bool isOn() const = 0;
};

struct Dimmable {
    virtual ~Dimmable() = default;
    virtual void setLevel(int level) = 0;
};

// The old base class: every device can do everything.
class Device : public Readable, public Switchable, public Dimmable {
protected:
    bool lit = false;

public:
    int read() const override { return 0; }
    void turnOn() override { lit = true; }
    void turnOff() override { lit = false; }
    bool isOn() const override { return lit; }
    void setLevel(int level) override {}
};

class Thermometer : public Device {
    int degrees;

public:
    explicit Thermometer(int degrees) : degrees(degrees) {}
    int read() const override { return degrees; }
};

class Plug : public Device {};

class DimLight : public Device {
    int level = 100;

public:
    int read() const override { return lit ? level : 0; }
    void setLevel(int to) override {
        lit = to > 0;
        if (to > 0) level = to;
    }
};

class SwitchPanel {
    vector<shared_ptr<Device>> devices;

public:
    int attach(shared_ptr<Switchable> device) {
        auto known = dynamic_pointer_cast<Device>(device);
        if (!known) return 0;
        devices.push_back(known);
        return devices.size();
    }

    string press(int button) {
        if (button < 1 || button > (int)devices.size()) return "no-button";
        auto& device = devices[button - 1];
        if (device->isOn()) {
            device->turnOff();
            return "off";
        }
        device->turnOn();
        return "on";
    }

    int allOff() {
        int lit = 0;
        for (auto& device : devices) {
            if (device->isOn()) {
                device->turnOff();
                lit++;
            }
        }
        return lit;
    }
};

// ---- The program around your classes. ----
struct Fan : Switchable {
    bool spins = false;
    int ons = 0, offs = 0;
    void turnOn() override { spins = true, ons++; }
    void turnOff() override { spins = false, offs++; }
    bool isOn() const override { return spins; }
};

struct Slot {
    shared_ptr<Readable> r;
    shared_ptr<Switchable> s;
    shared_ptr<Dimmable> m;
};

template <class T>
Slot look(shared_ptr<T> d) {
    return {dynamic_pointer_cast<Readable>(d), dynamic_pointer_cast<Switchable>(d), dynamic_pointer_cast<Dimmable>(d)};
}

int main() {
    int q;
    cin >> q;
    SwitchPanel panel;
    map<string, Slot> home;
    while (q--) {
        string what, name;
        int number = 0;
        cin >> what;
        if (what == "press") {
            cin >> number;
            cout << panel.press(number) << "\n";
            continue;
        }
        if (what == "alloff") {
            cout << panel.allOff() << "\n";
            continue;
        }
        cin >> name;
        if (what == "thermo" || what == "dim") cin >> number;
        Slot& d = home[name];
        if (what == "thermo") d = look(make_shared<Thermometer>(number));
        else if (what == "plug") d = look(make_shared<Plug>());
        else if (what == "light") d = look(make_shared<DimLight>());
        else if (what == "fan") d = look(make_shared<Fan>());
        else if (what == "roles") {
            string has = string(d.r ? " read" : "") + (d.s ? " switch" : "") + (d.m ? " dim" : "");
            cout << (has.empty() ? "-" : has.substr(1)) << "\n";
        } else if (what == "calls") {
            auto fan = dynamic_pointer_cast<Fan>(d.s);
            cout << fan->ons << " " << fan->offs << "\n";
        } else if (what == "read" ? !d.r : what == "dim" ? !d.m : !d.s) cout << "cannot\n";
        else if (what == "read") cout << d.r->read() << "\n";
        else if (what == "attach") cout << panel.attach(d.s) << "\n";
        else if (what == "state") cout << (d.s->isOn() ? "on" : "off") << "\n";
        else {
            if (what == "dim") d.m->setLevel(number);
            else if (what == "on") d.s->turnOn();
            else d.s->turnOff();
            cout << "ok\n";
        }
    }
}
