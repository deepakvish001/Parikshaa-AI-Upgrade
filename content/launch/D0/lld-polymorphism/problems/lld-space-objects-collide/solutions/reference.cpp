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

// What rock, ship and mine have in common: a life that ends at 0.
class Body : public SpaceObject {
    long long left;

public:
    explicit Body(long long life) : left(life) {}
    long long life() const override { return left; }
    void lose(long long amount) override { left = max(0LL, left - amount); }
};

class Rock : public Body {
public:
    explicit Rock(long long size) : Body(size) {}
    string meet(SpaceObject& other) override { return other.meetRock(*this); }
    string meetRock(SpaceObject& rock) override {
        long long own = life(), theirs = rock.life();
        lose(theirs);
        rock.lose(own);
        return "crash";
    }
    string meetShip(SpaceObject& ship) override {
        ship.lose(life());
        lose(life());
        return "hit";
    }
    string meetMine(SpaceObject& mine) override {
        lose(mine.life());
        mine.lose(mine.life());
        return "blast";
    }
};

class Ship : public Body {
public:
    explicit Ship(long long shield) : Body(shield) {}
    string meet(SpaceObject& other) override { return other.meetShip(*this); }
    string meetRock(SpaceObject& rock) override { return rock.meetShip(*this); }
    string meetShip(SpaceObject& ship) override {
        lose(1);
        ship.lose(1);
        return "bump";
    }
    string meetMine(SpaceObject& mine) override {
        lose(2 * mine.life());
        mine.lose(mine.life());
        return "boom";
    }
};

class Mine : public Body {
public:
    explicit Mine(long long power) : Body(power) {}
    string meet(SpaceObject& other) override { return other.meetMine(*this); }
    string meetRock(SpaceObject& rock) override { return rock.meetMine(*this); }
    string meetShip(SpaceObject& ship) override { return ship.meetMine(*this); }
    string meetMine(SpaceObject&) override { return "drift"; }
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
