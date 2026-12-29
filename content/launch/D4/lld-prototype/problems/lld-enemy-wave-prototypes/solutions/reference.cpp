#include <bits/stdc++.h>
using namespace std;

class Enemy;

struct Change {
    virtual ~Change() = default;
    virtual void apply(Enemy& enemy) const = 0;
};

class Enemy {
    string from, label;
    int life, pace;

public:
    Enemy(const string& origin, int health, int speed) : from(origin), label(origin), life(health), pace(speed) {}
    string origin() const { return from; }
    string title() const { return label; }
    int health() const { return life; }
    int speed() const { return pace; }
    void rename(const string& title) { label = title; }
    void setSpeed(int speed) { pace = speed; }
    void hurt(int damage) { life = max(0, life - damage); }
    shared_ptr<Enemy> clone() const { return make_shared<Enemy>(*this); }
};

class Spawner {
    map<string, shared_ptr<Enemy>> waves;
    vector<shared_ptr<Enemy>> enemies;

    shared_ptr<Enemy> enter(shared_ptr<Enemy> enemy) {
        enemies.push_back(enemy);
        return enemy;
    }

public:
    bool addWave(shared_ptr<Enemy> prototype) {
        return waves.emplace(prototype->origin(), prototype->clone()).second;
    }
    shared_ptr<Enemy> spawn(const string& origin, const Change& change) {
        auto wave = waves.find(origin);
        if (wave == waves.end()) return nullptr;
        shared_ptr<Enemy> enemy = wave->second->clone();
        change.apply(*enemy);
        return enter(enemy);
    }
    shared_ptr<Enemy> split(shared_ptr<Enemy> enemy) {
        return enemy->health() > 0 ? enter(enemy->clone()) : nullptr;
    }
    int made(const string& origin) const {
        return count_if(enemies.begin(), enemies.end(), [&](const auto& e) { return e->origin() == origin; });
    }
    int alive(const string& origin) const {
        return count_if(enemies.begin(), enemies.end(),
                        [&](const auto& e) { return e->origin() == origin && e->health() > 0; });
    }
};

// ---- The program around your classes. ----
struct Faster : public Change {
    int value;
    explicit Faster(int value) : value(value) {}
    void apply(Enemy& enemy) const override { enemy.setSpeed(enemy.speed() + value); }
};

struct Weaker : public Change {
    int value;
    explicit Weaker(int value) : value(value) {}
    void apply(Enemy& enemy) const override { enemy.hurt(value); }
};

struct Named : public Change {
    string value;
    explicit Named(const string& value) : value(value) {}
    void apply(Enemy& enemy) const override { enemy.rename(value); }
};

int main() {
    int q;
    cin >> q;
    Spawner spawner;
    vector<shared_ptr<Enemy>> enemies;
    auto show = [](const shared_ptr<Enemy>& e) {
        if (e) cout << e->title() << " " << e->health() << " " << e->speed() << "\n";
        else cout << "none\n";
    };
    while (q--) {
        string command, a, kind, value;
        int x, y;
        cin >> command;
        if (command == "new") { spawner = Spawner(); enemies.clear(); continue; }
        cin >> a;
        if (command == "wave") {
            cin >> x >> y;
            auto mine = make_shared<Enemy>(a, x, y);
            cout << (spawner.addWave(mine) ? "yes" : "no") << "\n";
            mine->rename("used");
            mine->hurt(1);
        }
        else if (command == "made") cout << spawner.made(a) << "\n";
        else if (command == "alive") cout << spawner.alive(a) << "\n";
        else if (command == "spawn") {
            cin >> kind >> value;
            unique_ptr<Change> change;
            if (kind == "named") change = make_unique<Named>(value);
            else if (kind == "fast") change = make_unique<Faster>(stoi(value));
            else change = make_unique<Weaker>(stoi(value));
            shared_ptr<Enemy> enemy = spawner.spawn(a, *change);
            if (enemy) enemies.push_back(enemy);
            show(enemy);
        }
        else {
            size_t i = stoul(a);
            shared_ptr<Enemy> enemy = i <= enemies.size() ? enemies[i - 1] : nullptr;
            if (command == "hurt") {
                cin >> x;
                if (enemy) { enemy->hurt(x); continue; }
            }
            if (command == "split" && enemy) {
                enemy = spawner.split(enemy);
                if (enemy) enemies.push_back(enemy);
            }
            show(enemy);
        }
    }
}
