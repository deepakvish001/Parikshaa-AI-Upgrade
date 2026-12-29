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
public:
    bool isOn() const override { return false; } // TODO
    void power(bool on) override {}
    int level() const override { return 0; }
    void setLevel(int level) override {}
    int topLevel() const override { return 0; }
};

class Fan : public Device {
public:
    bool isOn() const override { return false; }
    void power(bool on) override {}
    int level() const override { return 0; }
    void setLevel(int level) override {}
    int topLevel() const override { return 0; }
};

class Remote {
public:
    explicit Remote(shared_ptr<Device> device) {}
    virtual ~Remote() = default;
    virtual bool press() { return false; }
    virtual int up() { return 0; }
    virtual int down() { return 0; }
};

class SmartRemote : public Remote {
public:
    explicit SmartRemote(shared_ptr<Device> device) : Remote(device) {}
    int mute() { return 0; }
    int jump(int level) { return 0; }
    void connect(shared_ptr<Device> device) {}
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
