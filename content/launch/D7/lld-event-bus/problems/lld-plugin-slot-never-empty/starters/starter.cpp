#include <bits/stdc++.h>
using namespace std;

struct Plugin {
    virtual ~Plugin() = default;
    virtual string name() const = 0;
    virtual int change(int amount) = 0;
    virtual void told(int paid) = 0;
};

class NoPlugin : public Plugin {
public:
    string name() const override { return ""; } // TODO
    int change(int amount) override { return 0; }
    void told(int paid) override {}
};

class Slot {
public:
    shared_ptr<Plugin> put(shared_ptr<Plugin> plugin) { return make_shared<NoPlugin>(); }
    shared_ptr<Plugin> take() { return make_shared<NoPlugin>(); }
    shared_ptr<Plugin> current() const { return make_shared<NoPlugin>(); }
};

class Till {
public:
    explicit Till(Slot& slot) {}
    int sell(int amount) { return 0; }
    int takings() const { return 0; }
};

// ---- The program around your classes. ----
class Off : public Plugin {
    string name_;

protected:
    int n;

public:
    Off(string name, int n) : name_(move(name)), n(n) {}
    string name() const override { return name_; }
    int change(int amount) override { return max(0, amount - n); }
    void told(int paid) override { cout << name_ << " " << paid << "\n"; }
};

vector<shared_ptr<Plugin>> gone;  // plug-ins that left by themselves stay alive here

class Half : public Off {
    Slot& slot;

public:
    Half(string name, int n, Slot& slot) : Off(move(name), n), slot(slot) {}
    int change(int amount) override {
        if (--n == 0) gone.push_back(slot.take());
        return amount / 2;
    }
};

int main() {
    int q;
    cin >> q;
    Slot slot;
    vector<Till> tills;
    while (q--) {
        string cmd, name;
        int t, n;
        cin >> cmd;
        if (cmd == "till") tills.emplace_back(slot);
        else if (cmd == "off") {
            cin >> name >> n;
            cout << slot.put(make_shared<Off>(name, n))->name() << "\n";
        } else if (cmd == "half") {
            cin >> name >> n;
            cout << slot.put(make_shared<Half>(name, n, slot))->name() << "\n";
        } else if (cmd == "clear") cout << slot.put(nullptr)->name() << "\n";
        else if (cmd == "take") cout << slot.take()->name() << "\n";
        else if (cmd == "who") cout << slot.current()->name() << "\n";
        else if (cmd == "sell") {
            cin >> t >> n;
            int paid = tills[t - 1].sell(n);
            cout << paid << "\n";
        } else {
            cin >> t;
            cout << tills[t - 1].takings() << "\n";
        }
    }
}
