#include <bits/stdc++.h>
using namespace std;

struct Device {
    virtual ~Device() = default;
    virtual bool isOn() const = 0;
    virtual void power(bool on) = 0;
    virtual int level() const = 0;
    virtual void setLevel(int level) = 0;
    virtual int topLevel() const = 0;
};

class Tv : public Device {
    bool on = false;
    int now = 10;

public:
    bool isOn() const override { return on; }
    void power(bool state) override { on = state; }
    int level() const override { return now; }
    void setLevel(int level) override { now = max(0, min(40, level)); }
    int topLevel() const override { return 40; }
};

class Fan : public Device {
    bool on = false;
    int now = 1;

public:
    bool isOn() const override { return on; }
    void power(bool state) override {
        on = state;
        if (!on) now = 1;
    }
    int level() const override { return now; }
    void setLevel(int level) override { now = max(1, min(5, level)); }
    int topLevel() const override { return 5; }
};

class Remote {
protected:
    shared_ptr<Device> device;

public:
    explicit Remote(shared_ptr<Device> device) : device(move(device)) {}
    virtual ~Remote() = default;
    virtual bool press() {
        device->power(!device->isOn());
        return device->isOn();
    }
    virtual int up() {
        if (device->isOn() && device->level() < device->topLevel()) device->setLevel(device->level() + 1);
        return device->level();
    }
    virtual int down() {
        if (device->isOn() && device->level() > 0) device->setLevel(device->level() - 1);
        return device->level();
    }
};

class SmartRemote : public Remote {
    static const int NONE = -1;
    int kept = NONE;

    void giveBack() {
        if (kept == NONE) return;
        device->setLevel(kept);
        kept = NONE;
    }

public:
    explicit SmartRemote(shared_ptr<Device> device) : Remote(move(device)) {}
    bool press() override {
        kept = NONE;
        return Remote::press();
    }
    int up() override {
        if (device->isOn()) giveBack();
        return Remote::up();
    }
    int down() override {
        if (device->isOn()) giveBack();
        return Remote::down();
    }
    int mute() {
        if (device->isOn()) {
            if (kept == NONE) {
                kept = device->level();
                device->setLevel(0);
            } else {
                giveBack();
            }
        }
        return device->level();
    }
    int jump(int level) {
        kept = NONE;
        if (!device->isOn()) device->power(true);
        device->setLevel(min(level, device->topLevel()));
        return device->level();
    }
    void connect(shared_ptr<Device> other) {
        giveBack();
        device = move(other);
    }
};

// ---- The program around your classes. ----
class Heater : public Device {
    bool on = false;
    int now = 4;

public:
    bool isOn() const override { return on; }
    void power(bool state) override {
        on = state;
        cout << "heater power " << (on ? "on" : "off") << "\n";
    }
    int level() const override { return now; }
    void setLevel(int level) override {
        now = level;
        cout << "heater level " << level << "\n";
    }
    int topLevel() const override { return 9; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Device>> devices;
    map<string, shared_ptr<Remote>> remotes;
    map<string, shared_ptr<SmartRemote>> smart;
    while (q--) {
        string name, key, a;
        cin >> name >> key;
        if (name == "tv") devices[key] = make_shared<Tv>();
        else if (name == "fan") devices[key] = make_shared<Fan>();
        else if (name == "heater") devices[key] = make_shared<Heater>();
        else if (name == "basic") { cin >> a; remotes[key] = make_shared<Remote>(devices[a]); }
        else if (name == "smart") { cin >> a; remotes[key] = smart[key] = make_shared<SmartRemote>(devices[a]); }
        else if (name == "connect") { cin >> a; smart[key]->connect(devices[a]); }
        else if (name == "press") { bool on = remotes[key]->press(); cout << (on ? "on" : "off") << "\n"; }
        else if (name == "show") cout << (devices[key]->isOn() ? "on " : "off ") << devices[key]->level() << "\n";
        else {
            int level;
            if (name == "up") level = remotes[key]->up();
            else if (name == "down") level = remotes[key]->down();
            else if (name == "mute") level = smart[key]->mute();
            else { cin >> level; level = smart[key]->jump(level); }
            cout << level << "\n";
        }
    }
}
