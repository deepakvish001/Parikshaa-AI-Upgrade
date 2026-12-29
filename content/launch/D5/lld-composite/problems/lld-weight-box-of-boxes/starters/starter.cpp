#include <bits/stdc++.h>
using namespace std;

struct Packable {
    virtual ~Packable() = default;
    virtual long long weight() const = 0;
};

class Item : public Packable {
public:
    explicit Item(long long grams) {} // TODO
    long long weight() const override { return 0; }
};

class Box : public Packable {
public:
    explicit Box(long long grams) {}
    void put(shared_ptr<Packable> thing) {}
    long long weight() const override { return 0; }
};

// ---- The program around your classes. ----
class Bottle : public Packable {
    long long grams;

public:
    explicit Bottle(long long grams) : grams(grams) {}
    void pour(long long more) { grams += more; }
    long long weight() const override { return grams; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Packable>> things;
    while (q--) {
        string name, key, box;
        long long g;
        cin >> name >> key;
        if (name == "item") { cin >> g; things[key] = make_shared<Item>(g); }
        else if (name == "box") { cin >> g; things[key] = make_shared<Box>(g); }
        else if (name == "bottle") { cin >> g; things[key] = make_shared<Bottle>(g); }
        else if (name == "pour") { cin >> g; dynamic_pointer_cast<Bottle>(things[key])->pour(g); }
        else if (name == "put") { cin >> box; dynamic_pointer_cast<Box>(things[box])->put(things[key]); }
        else cout << things[key]->weight() << "\n";
    }
}
