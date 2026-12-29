#include <bits/stdc++.h>
using namespace std;

struct SpaceObject {
    virtual ~SpaceObject() = default;
    virtual long long life() const = 0;
    virtual void lose(long long amount) = 0;
    virtual string meet(SpaceObject& other) = 0;
    virtual string meetRock(SpaceObject& rock) = 0;
    virtual string meetShip(SpaceObject& ship) = 0;
    virtual string meetMine(SpaceObject& mine) = 0;
};

class Rock : public SpaceObject {
public:
    explicit Rock(long long size) {} // TODO
    long long life() const override { return 0; }
    void lose(long long amount) override {}
    string meet(SpaceObject& other) override { return ""; }
    string meetRock(SpaceObject& rock) override { return ""; }
    string meetShip(SpaceObject& ship) override { return ""; }
    string meetMine(SpaceObject& mine) override { return ""; }
};

class Ship : public SpaceObject {
public:
    explicit Ship(long long shield) {}
    long long life() const override { return 0; }
    void lose(long long amount) override {}
    string meet(SpaceObject& other) override { return ""; }
    string meetRock(SpaceObject& rock) override { return ""; }
    string meetShip(SpaceObject& ship) override { return ""; }
    string meetMine(SpaceObject& mine) override { return ""; }
};

class Mine : public SpaceObject {
public:
    explicit Mine(long long power) {}
    long long life() const override { return 0; }
    void lose(long long amount) override {}
    string meet(SpaceObject& other) override { return ""; }
    string meetRock(SpaceObject& rock) override { return ""; }
    string meetShip(SpaceObject& ship) override { return ""; }
    string meetMine(SpaceObject& mine) override { return ""; }
};

// ---- The program around your classes. ----
class Cloud : public SpaceObject {
public:
    long long life() const override { return 1; }
    void lose(long long) override {}
    string meet(SpaceObject& other) override {
        other.lose(1);
        return "fog";
    }

    string meetRock(SpaceObject& rock) override {
        rock.lose(2);
        return "soak";
    }

    string meetShip(SpaceObject&) override { return "hide"; }
    string meetMine(SpaceObject& mine) override {
        mine.lose(mine.life());
        return "fizzle";
    }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<SpaceObject>> space;
    while (q--) {
        string name, a, b;
        long long n;
        cin >> name >> a;
        if (name == "rock") { cin >> n; space[a] = make_shared<Rock>(n); }
        else if (name == "ship") { cin >> n; space[a] = make_shared<Ship>(n); }
        else if (name == "mine") { cin >> n; space[a] = make_shared<Mine>(n); }
        else if (name == "cloud") space[a] = make_shared<Cloud>();
        else if (name == "life") cout << space[a]->life() << "\n";
        else {
            cin >> b;
            SpaceObject &x = *space[a], &y = *space[b];
            if (x.life() > 0 && y.life() > 0) {
                string word = x.meet(y);
                cout << word << " " << x.life() << " " << y.life() << "\n";
            } else cout << "gone\n";
        }
    }
}
