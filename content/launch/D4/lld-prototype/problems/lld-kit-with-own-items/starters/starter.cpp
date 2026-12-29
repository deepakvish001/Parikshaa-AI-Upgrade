#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    int count;
    Item(const string& name, int count) : name(name), count(count) {}
    bool use(int n) {
        if (n > count) return false;
        count -= n;
        return true;
    }
};

class Kit {
public:
    explicit Kit(const string& name) {} // TODO
    string name() const { return ""; }
    bool add(shared_ptr<Item> item) { return false; }
    shared_ptr<Item> find(const string& name) const { return nullptr; }
    bool remove(const string& name) { return false; }
    vector<shared_ptr<Item>> items() const { return {}; }
    shared_ptr<Kit> clone(const string& name) const { return make_shared<Kit>(name); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Kit>> kits;
    auto say = [](bool ok) { cout << (ok ? "yes" : "no") << "\n"; };
    while (q--) {
        string command, name, a;
        int n;
        cin >> command >> name;
        if (command == "kit") { kits[name] = make_shared<Kit>(name); continue; }
        shared_ptr<Kit> kit = kits[name];
        if (command != "items") cin >> a;
        if (command == "clone") kits[a] = kit->clone(a);
        else if (command == "add") { cin >> n; say(kit->add(make_shared<Item>(a, n))); }
        else if (command == "use") {
            cin >> n;
            shared_ptr<Item> item = kit->find(a);
            if (item) say(item->use(n));
            else cout << "none\n";
        }
        else if (command == "remove") say(kit->remove(a));
        else {
            auto listed = kit->items();
            cout << kit->name();
            for (const auto& item : listed) cout << " " << item->name << ":" << item->count;
            cout << (listed.empty() ? " -\n" : "\n");
            listed.clear();
        }
    }
}
