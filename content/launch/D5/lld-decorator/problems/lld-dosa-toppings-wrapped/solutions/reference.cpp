#include <bits/stdc++.h>
using namespace std;

struct Dish {
    virtual ~Dish() = default;
    virtual long long price() const = 0;
    virtual string label() const = 0;
};

class Dosa : public Dish {
    string kind;
    long long cost;

public:
    Dosa(string kind, long long cost) : kind(move(kind)), cost(cost) {}
    long long price() const override { return cost; }
    string label() const override { return kind; }
};

class Topping : public Dish {
    shared_ptr<Dish> inside;
    string word;
    long long cost;

public:
    Topping(shared_ptr<Dish> inside, string word, long long cost)
        : inside(move(inside)), word(move(word)), cost(cost) {}
    long long price() const override { return inside->price() + cost; }
    string label() const override { return inside->label() + "+" + word; }
};

class Family : public Dish {
    shared_ptr<Dish> inside;

public:
    explicit Family(shared_ptr<Dish> inside) : inside(move(inside)) {}
    long long price() const override { return 2 * inside->price(); }
    string label() const override { return "family(" + inside->label() + ")"; }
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
