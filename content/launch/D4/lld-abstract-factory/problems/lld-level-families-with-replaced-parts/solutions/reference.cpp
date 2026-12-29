#include <bits/stdc++.h>
using namespace std;

struct Enemy {
    virtual ~Enemy() = default;
    virtual string name() const = 0;
    virtual int hit(int force) = 0;
};

struct Ground {
    virtual ~Ground() = default;
    virtual string name() const = 0;
    virtual int force(int damage) const = 0;
};

struct Prize {
    virtual ~Prize() = default;
    virtual string name() const = 0;
    virtual int coins() const = 0;
};

struct WorldKit {
    virtual ~WorldKit() = default;
    virtual unique_ptr<Enemy> makeEnemy() = 0;
    virtual unique_ptr<Ground> makeGround() = 0;
    virtual unique_ptr<Prize> makePrize() = 0;
};

class Beast : public Enemy {
    string called;
    int strength;

public:
    Beast(string called, int strength) : called(move(called)), strength(strength) {}
    string name() const override { return called; }
    int hit(int force) override { return strength = max(0, strength - force); }
};

class Grass : public Ground {
public:
    string name() const override { return "grass"; }
    int force(int damage) const override { return damage; }
};

class Ice : public Ground {
public:
    string name() const override { return "ice"; }
    int force(int damage) const override { return damage / 2; }
};

class Treasure : public Prize {
    string called;
    int worth;

public:
    Treasure(string called, int worth) : called(move(called)), worth(worth) {}
    string name() const override { return called; }
    int coins() const override { return worth; }
};

class ForestKit : public WorldKit {
public:
    unique_ptr<Enemy> makeEnemy() override { return make_unique<Beast>("wolf", 30); }
    unique_ptr<Ground> makeGround() override { return make_unique<Grass>(); }
    unique_ptr<Prize> makePrize() override { return make_unique<Treasure>("honey", 10); }
};

class SnowKit : public WorldKit {
public:
    unique_ptr<Enemy> makeEnemy() override { return make_unique<Beast>("bear", 50); }
    unique_ptr<Ground> makeGround() override { return make_unique<Ice>(); }
    unique_ptr<Prize> makePrize() override { return make_unique<Treasure>("gem", 25); }
};

class LevelKit : public WorldKit {
    shared_ptr<WorldKit> parent, enemyFrom, groundFrom, prizeFrom;

public:
    explicit LevelKit(shared_ptr<WorldKit> kit) : parent(kit), enemyFrom(kit), groundFrom(kit), prizeFrom(kit) {}
    unique_ptr<Enemy> makeEnemy() override { return enemyFrom->makeEnemy(); }
    unique_ptr<Ground> makeGround() override { return groundFrom->makeGround(); }
    unique_ptr<Prize> makePrize() override { return prizeFrom->makePrize(); }
    void replaceEnemy(shared_ptr<WorldKit> kit) { enemyFrom = move(kit); }
    void replaceGround(shared_ptr<WorldKit> kit) { groundFrom = move(kit); }
    void replacePrize(shared_ptr<WorldKit> kit) { prizeFrom = move(kit); }
    void restoreEnemy() { enemyFrom = parent; }
    void restoreGround() { groundFrom = parent; }
    void restorePrize() { prizeFrom = parent; }
};

class Room {
    shared_ptr<WorldKit> kit;
    unique_ptr<Ground> ground;
    unique_ptr<Enemy> enemy;
    int sum = 0;

public:
    explicit Room(shared_ptr<WorldKit> from) : kit(move(from)) {
        ground = kit->makeGround();
        enemy = kit->makeEnemy();
    }
    vector<string> look() const { return {enemy->name(), ground->name()}; }
    string hit(int damage) {
        string name = enemy->name();
        int left = enemy->hit(ground->force(damage));
        if (left > 0) return name + " " + to_string(left);
        auto prize = kit->makePrize();
        sum += prize->coins();
        enemy = kit->makeEnemy();
        return name + " beaten " + prize->name();
    }
    int coins() const { return sum; }
};

// ---- The program around your classes. ----
struct OwnEnemy : Enemy {
    string called;
    int strength;
    OwnEnemy(string called, int strength) : called(move(called)), strength(strength) {}
    string name() const override { return called; }
    int hit(int force) override { return strength = max(0, strength - force); }
};

struct OwnGround : Ground {
    string called;
    explicit OwnGround(string called) : called(move(called)) {}
    string name() const override { return called; }
    int force(int damage) const override { return damage + 1; }
};

struct OwnPrize : Prize {
    string called;
    int number;
    OwnPrize(string called, int number) : called(move(called)), number(number) {}
    string name() const override { return called; }
    int coins() const override { return number; }
};

struct OwnKit : WorldKit {
    string word;
    int strength, made = 0;
    OwnKit(string word, int strength) : word(move(word)), strength(strength) {}
    string next(const string& part) { return word + "-" + part + "-" + to_string(++made); }
    unique_ptr<Enemy> makeEnemy() override { return make_unique<OwnEnemy>(next("enemy"), strength); }
    unique_ptr<Ground> makeGround() override { return make_unique<OwnGround>(next("ground")); }
    unique_ptr<Prize> makePrize() override {
        string name = next("prize");
        return make_unique<OwnPrize>(name, made);
    }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<WorldKit>> kits;
    vector<shared_ptr<Room>> rooms;
    shared_ptr<Room> room;
    while (q--) {
        string name, word;
        int a, b;
        cin >> name;
        if (name == "kit") {
            cin >> word;
            if (word == "forest") kits.push_back(make_shared<ForestKit>());
            else if (word == "snow") kits.push_back(make_shared<SnowKit>());
            else if (word == "level") { cin >> a; kits.push_back(make_shared<LevelKit>(kits[a - 1])); }
            else { cin >> word >> a; kits.push_back(make_shared<OwnKit>(word, a)); }
        } else if (name == "replace") {
            cin >> a >> word >> b;
            auto level = dynamic_pointer_cast<LevelKit>(kits[a - 1]);
            if (word == "enemy") level->replaceEnemy(kits[b - 1]);
            else if (word == "ground") level->replaceGround(kits[b - 1]);
            else level->replacePrize(kits[b - 1]);
        } else if (name == "restore") {
            cin >> a >> word;
            auto level = dynamic_pointer_cast<LevelKit>(kits[a - 1]);
            if (word == "enemy") level->restoreEnemy();
            else if (word == "ground") level->restoreGround();
            else level->restorePrize();
        } else if (name == "room") { cin >> a; rooms.push_back(room = make_shared<Room>(kits[a - 1])); }
        else if (name == "use") { cin >> a; room = rooms[a - 1]; }
        else if (name == "look") {
            vector<string> names = room->look();
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            cout << "\n";
        } else if (name == "hit") { cin >> a; cout << room->hit(a) << "\n"; }
        else cout << room->coins() << "\n";
    }
}
