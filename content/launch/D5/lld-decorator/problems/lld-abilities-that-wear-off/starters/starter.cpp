#include <bits/stdc++.h>
using namespace std;

struct Fighter {
    virtual ~Fighter() = default;
    virtual long long power() const = 0;
    virtual long long shield() const = 0;
};

class Ability : public Fighter {
    shared_ptr<Fighter> inner;

public:
    void wrap(shared_ptr<Fighter> fighter) { inner = move(fighter); }
    shared_ptr<Fighter> inside() const { return inner; } // nullptr when the ability is free
    long long power() const override { return inner->power(); }
    long long shield() const override { return inner->shield(); }
};

class Strong : public Ability {
public:
    explicit Strong(long long add) {} // TODO
};

class Rage : public Ability {
};

class Player {
public:
    explicit Player(shared_ptr<Fighter> body) {}
    bool gain(shared_ptr<Ability> ability) { return false; }
    bool lose(shared_ptr<Ability> ability) { return false; }
    long long power() const { return 0; }
    long long shield() const { return 0; }
};

// ---- The program around your classes. ----
struct Body : Fighter {
    long long p = 10, s = 10;
    long long power() const override { return p; }
    long long shield() const override { return s; }
};

class Cap : public Ability {
    long long limit;

public:
    explicit Cap(long long limit) : limit(limit) {}
    long long power() const override { return min(limit, inside()->power()); }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Body>> bodies;
    map<string, shared_ptr<Player>> players;
    for (string who : {"a", "b"}) {
        bodies[who] = make_shared<Body>();
        players[who] = make_shared<Player>(bodies[who]);
    }

    map<string, shared_ptr<Ability>> abilities;
    while (q--) {
        string name, x, y;
        long long n, m;
        cin >> name >> x;
        if (name == "strong") { cin >> n; abilities[x] = make_shared<Strong>(n); }
        else if (name == "rage") abilities[x] = make_shared<Rage>();
        else if (name == "cap") { cin >> n; abilities[x] = make_shared<Cap>(n); }
        else if (name == "gain") { cin >> y; cout << (players[x]->gain(abilities[y]) ? "yes" : "no") << "\n"; }
        else if (name == "lose") { cin >> y; cout << (players[x]->lose(abilities[y]) ? "yes" : "no") << "\n"; }
        else if (name == "train") { cin >> n >> m; bodies[x]->p += n; bodies[x]->s += m; }
        else if (name == "at") cout << (abilities[x]->inside() ? to_string(abilities[x]->power()) : "free") << "\n";
        else cout << (name == "power" ? players[x]->power() : players[x]->shield()) << "\n";
    }
}
