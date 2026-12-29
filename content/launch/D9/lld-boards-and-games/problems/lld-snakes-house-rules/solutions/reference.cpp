#include <bits/stdc++.h>
using namespace std;

struct HouseRule {
    virtual ~HouseRule() = default;
    virtual int move(int at, int roll, int to) const { return to; }
    virtual bool again(int roll, int square) const { return false; }
};

class StartWith : public HouseRule {
    int number;

public:
    explicit StartWith(int number) : number(number) {}
    int move(int at, int roll, int to) const override { return at == 0 && roll != number ? at : to; }
};

class Bounce : public HouseRule {
    int last;

public:
    explicit Bounce(int last) : last(last) {}
    int move(int, int, int to) const override { return to > last ? 2 * last - to : to; }
};

class RollAgain : public HouseRule {
    int number;

public:
    explicit RollAgain(int number) : number(number) {}
    bool again(int roll, int) const override { return roll == number; }
};

class Game {
    int last;
    vector<string> names;
    map<string, int> squares;
    map<int, int> jumps;
    vector<shared_ptr<HouseRule>> rules;
    size_t current = 0;
    string won = "-";

    int target(int at, int number) const {
        int to = at + number;
        for (const auto& rule : rules) to = rule->move(at, number, to);
        if (to > last || to == at) return at;
        auto jump = jumps.find(to);
        return jump == jumps.end() ? to : jump->second;
    }
    bool rollsAgain(int number, int square) const {
        for (const auto& rule : rules)
            if (rule->again(number, square)) return true;
        return false;
    }

public:
    Game(int last, vector<string> players) : last(last), names(std::move(players)) {
        for (const auto& name : names) squares[name] = 0;
    }
    bool addJump(int start, int end) {
        if (start < 1 || start >= last || end < 1 || end > last || start == end) return false;
        return jumps.emplace(start, end).second;
    }
    void addRule(shared_ptr<HouseRule> rule) { rules.push_back(std::move(rule)); }
    int roll(int number) {
        if (won != "-") return -1;
        string name = turn();
        int square = target(squares[name], number);
        squares[name] = square;
        if (square == last) won = name;
        else if (!rollsAgain(number, square)) current = (current + 1) % names.size();
        return square;
    }
    int where(const string& name) const { return squares.at(name); }
    string turn() const { return won == "-" ? names[current] : "-"; }
    string winner() const { return won; }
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
