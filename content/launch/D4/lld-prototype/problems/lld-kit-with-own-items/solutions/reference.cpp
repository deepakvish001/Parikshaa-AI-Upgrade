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
    string label;
    vector<shared_ptr<Item>> held;

public:
    explicit Kit(const string& name) : label(name) {}
    string name() const { return label; }
    bool add(shared_ptr<Item> item) {
        if (find(item->name)) return false;
        held.push_back(move(item));
        return true;
    }
    shared_ptr<Item> find(const string& name) const {
        for (const auto& item : held)
            if (item->name == name) return item;
        return nullptr;
    }
    bool remove(const string& name) {
        for (size_t i = 0; i < held.size(); i++)
            if (held[i]->name == name) {
                held.erase(held.begin() + i);
                return true;
            }
        return false;
    }
    vector<shared_ptr<Item>> items() const { return held; }
    shared_ptr<Kit> clone(const string& name) const {
        auto twin = make_shared<Kit>(name);
        for (const auto& item : held) twin->held.push_back(make_shared<Item>(*item));
        return twin;
    }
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
