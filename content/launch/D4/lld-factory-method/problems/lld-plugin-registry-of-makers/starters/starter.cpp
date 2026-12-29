#include <bits/stdc++.h>
using namespace std;

struct Plugin {
    virtual ~Plugin() = default;
    virtual long long handle(int number) = 0;
};

using Maker = function<shared_ptr<Plugin>(int setting)>;

class PluginRegistry {
public:
    bool registerMaker(const string& name, Maker maker) { return false; } // TODO
    bool unregister(const string& name) { return false; }
    shared_ptr<Plugin> create(const string& name, int setting) const { return nullptr; }
    vector<string> names() const { return {}; }
};

class RunningTotal : public Plugin {
public:
    explicit RunningTotal(int start) {}
    long long handle(int number) override { return 0; }
    static bool install(PluginRegistry& registry) { return false; }
};

class UpperLimit : public Plugin {
public:
    explicit UpperLimit(int limit) {}
    long long handle(int number) override { return 0; }
    static bool install(PluginRegistry& registry) { return false; }
};

// ---- The program around your classes. ----
class Times : public Plugin {
    int setting;

public:
    explicit Times(int setting) : setting(setting) {}
    long long handle(int number) override { return 1LL * number * setting; }
};

int main() {
    int q, calls = 0;
    cin >> q;
    PluginRegistry registry;
    map<string, shared_ptr<Plugin>> items;
    Maker own = [&calls](int setting) {
        calls++;
        return make_shared<Times>(setting);
    };
    while (q--) {
        string name, a, b;
        int number;
        cin >> name;
        if (name == "install") {
            cin >> a;
            bool done = a == "total" ? RunningTotal::install(registry) : UpperLimit::install(registry);
            cout << (done ? "yes" : "no");
        } else if (name == "own") {
            cin >> a;
            cout << (registry.registerMaker(a, own) ? "yes" : "no");
        } else if (name == "remove") {
            cin >> a;
            cout << (registry.unregister(a) ? "yes" : "no");
        } else if (name == "make") {
            cin >> a >> b >> number;
            auto made = registry.create(b, number);
            if (made) items[a] = made;
            cout << (made ? "made" : "refused");
        } else if (name == "send") {
            cin >> a >> number;
            if (items.count(a)) cout << items[a]->handle(number);
            else cout << "none";
        } else if (name == "names") {
            string all;
            for (const string& s : registry.names()) all += (all.empty() ? "" : " ") + s;
            cout << (all.empty() ? "-" : all);
        } else {
            cout << calls;
        }
        cout << "\n";
    }
}
