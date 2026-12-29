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
    string name() const override { return "none"; }
    int change(int amount) override { return amount; }
    void told(int) override {}
};

class Slot {
    shared_ptr<Plugin> plugin = make_shared<NoPlugin>();

public:
    shared_ptr<Plugin> put(shared_ptr<Plugin> next) {
        if (!next) next = make_shared<NoPlugin>();
        swap(plugin, next);
        return next;
    }
    shared_ptr<Plugin> take() { return put(nullptr); }
    shared_ptr<Plugin> current() const { return plugin; }
};

class Till {
    Slot& slot;
    int sum = 0;

public:
    explicit Till(Slot& slot) : slot(slot) {}
    int sell(int amount) {
        shared_ptr<Plugin> plugin = slot.current();
        int paid = plugin->change(amount);
        sum += paid;
        plugin->told(paid);
        return paid;
    }
    int takings() const { return sum; }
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
