#include <bits/stdc++.h>
using namespace std;

struct Dish {
    virtual ~Dish() = default;
    virtual long long price() const = 0;
    virtual string label() const = 0;
};

class Dosa : public Dish {
public:
    Dosa(string kind, long long cost) {} // TODO
    long long price() const override { return 0; }
    string label() const override { return ""; }
};

class Topping : public Dish {
public:
    Topping(shared_ptr<Dish> inside, string word, long long cost) {}
    long long price() const override { return 0; }
    string label() const override { return ""; }
};

class Family : public Dish {
public:
    explicit Family(shared_ptr<Dish> inside) {}
    long long price() const override { return 0; }
    string label() const override { return ""; }
};

// ---- The program around your classes. ----
long long board = 50;

struct Special : Dish {
    long long price() const override { return board; }
    string label() const override { return "special"; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Dish>> dishes;
    while (q--) {
        string name, x, y, word;
        long long cost;
        cin >> name;
        if (name == "board") { cin >> board; continue; }
        cin >> x;
        if (name == "dosa") { cin >> word >> cost; dishes[x] = make_shared<Dosa>(word, cost); }
        else if (name == "special") dishes[x] = make_shared<Special>();
        else if (name == "top") { cin >> y >> word >> cost; dishes[x] = make_shared<Topping>(dishes[y], word, cost); }
        else if (name == "family") { cin >> y; dishes[x] = make_shared<Family>(dishes[y]); }
        else if (name == "price") cout << dishes[x]->price() << "\n";
        else cout << dishes[x]->label() << "\n";
    }
}
