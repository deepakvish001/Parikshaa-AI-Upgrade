#include <bits/stdc++.h>
using namespace std;

struct Ball {
    virtual ~Ball() = default;
    virtual int teamRuns() const = 0;
    virtual int batterRuns() const { return 0; }
    virtual int ran() const { return 0; }
    virtual bool counts() const { return true; }
    virtual bool isOut() const { return false; }
};

class Hit : public Ball {
public:
    explicit Hit(int runs) {} // TODO
    int teamRuns() const override { return 0; }
};

class Wide : public Ball {
public:
    explicit Wide(int ran) {}
    int teamRuns() const override { return 0; }
};

class NoBall : public Ball {
public:
    explicit NoBall(int runs) {}
    int teamRuns() const override { return 0; }
};

class Byes : public Ball {
public:
    explicit Byes(int ran) {}
    int teamRuns() const override { return 0; }
};

class Out : public Ball {
public:
    int teamRuns() const override { return 0; }
};

class Innings {
public:
    Innings(const vector<string>& players, int overs, int target) {}
    bool bowl(shared_ptr<Ball> ball) { return false; }
    bool undo() { return false; }
    string result() const { return ""; }
    string score() const { return ""; }
    vector<string> batting() const { return {}; }
    int runsOf(const string& player) const { return 0; }
    int extras() const { return 0; }
};

// ---- The program around your classes. ----
class RunOut : public Ball {
    int times;

public:
    explicit RunOut(int times) : times(times) {}
    int teamRuns() const override { return times; }
    int batterRuns() const override { return times; }
    int ran() const override { return times; }
    bool isOut() const override { return true; }
};

class Penalty : public Ball {
public:
    int teamRuns() const override { return 5; }
    bool counts() const override { return false; }
};

shared_ptr<Ball> make(const string& kind) {
    if (kind == "out") return make_shared<Out>();
    if (kind == "penalty") return make_shared<Penalty>();
    int x;
    cin >> x;
    if (kind == "hit") return make_shared<Hit>(x);
    if (kind == "wide") return make_shared<Wide>(x);
    if (kind == "noball") return make_shared<NoBall>(x);
    if (kind == "byes") return make_shared<Byes>(x);
    return make_shared<RunOut>(x);
}

int main() {
    int q, now = 0;
    cin >> q;
    vector<vector<string>> lists(2, {"asha", "ravi"});
    vector<Innings> games{Innings(lists[0], 1, 0), Innings(lists[1], 1, 0)};
    while (q--) {
        string name, who;
        cin >> name;
        Innings& game = games[now];
        if (name == "new") {
            int overs, target, n;
            cin >> overs >> target >> n;
            lists[now].assign(n, "");
            for (auto& player : lists[now]) cin >> player;
            game = Innings(lists[now], overs, target);
        } else if (name == "other") now = 1 - now;
        else if (name == "late") { cin >> who; lists[now].push_back(who); }
        else if (name == "undo") cout << (game.undo() ? "undone" : "nothing") << "\n";
        else if (name == "result") cout << game.result() << "\n";
        else if (name == "score") cout << game.score() << "\n";
        else if (name == "batting") {
            string line;
            for (const auto& player : game.batting()) line += (line.empty() ? "" : " ") + player;
            cout << line << "\n";
        } else if (name == "runs") { cin >> who; cout << game.runsOf(who) << "\n"; }
        else if (name == "extras") cout << game.extras() << "\n";
        else if (!game.bowl(make(name))) cout << "refused\n";
    }
}
