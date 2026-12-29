#include <bits/stdc++.h>
using namespace std;

struct HouseRule {
    virtual ~HouseRule() = default;
    virtual int move(int at, int roll, int to) const { return to; }
    virtual bool again(int roll, int square) const { return false; }
};

class StartWith : public HouseRule {
public:
    explicit StartWith(int number) {} // TODO
};

class Bounce : public HouseRule {
public:
    explicit Bounce(int last) {}
};

class RollAgain : public HouseRule {
public:
    explicit RollAgain(int number) {}
};

class Game {
public:
    Game(int last, vector<string> names) {}
    bool addJump(int start, int end) { return false; }
    void addRule(shared_ptr<HouseRule> rule) {}
    int roll(int number) { return 0; }
    int where(const string& name) const { return 0; }
    string turn() const { return ""; }
    string winner() const { return ""; }
};

// ---- The program around your classes. ----
class Slip : public HouseRule {
    int step;

public:
    explicit Slip(int step) : step(step) {}
    int move(int, int, int to) const override { return to > 0 && to % step == 0 ? to - 1 : to; }
};

class Rest : public HouseRule {
    int place;

public:
    explicit Rest(int place) : place(place) {}
    bool again(int, int square) const override { return square == place; }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Game>> games;
    while (q--) {
        string name, g, who;
        int a, b, k;
        cin >> name >> g;
        if (name == "game") {
            cin >> a >> k;
            vector<string> names(k);
            for (auto& n : names) cin >> n;
            games[g] = make_shared<Game>(a, names);
            continue;
        }
        Game& game = *games.at(g);
        if (name == "jump") { cin >> a >> b; cout << (game.addJump(a, b) ? "yes" : "no") << "\n"; }
        else if (name == "start") { cin >> a; game.addRule(make_shared<StartWith>(a)); }
        else if (name == "bounce") { cin >> a; game.addRule(make_shared<Bounce>(a)); }
        else if (name == "again") { cin >> a; game.addRule(make_shared<RollAgain>(a)); }
        else if (name == "slip") { cin >> a; game.addRule(make_shared<Slip>(a)); }
        else if (name == "rest") { cin >> a; game.addRule(make_shared<Rest>(a)); }
        else if (name == "roll") {
            cin >> k;
            for (int i = 0; i < k; i++) { cin >> a; cout << (i ? " " : "") << game.roll(a); }
            cout << "\n";
        }
        else if (name == "where") { cin >> who; cout << game.where(who) << "\n"; }
        else cout << (name == "turn" ? game.turn() : game.winner()) << "\n";
    }
}
