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
    int runs;

public:
    explicit Hit(int runs) : runs(runs) {}
    int teamRuns() const override { return runs; }
    int batterRuns() const override { return runs; }
    int ran() const override { return runs == 4 || runs == 6 ? 0 : runs; }
};

class Wide : public Ball {
    int times;

public:
    explicit Wide(int ran) : times(ran) {}
    int teamRuns() const override { return 1 + times; }
    int ran() const override { return times; }
    bool counts() const override { return false; }
};

class NoBall : public Hit {
public:
    using Hit::Hit;
    int teamRuns() const override { return 1 + Hit::teamRuns(); }
    bool counts() const override { return false; }
};

class Byes : public Ball {
    int times;

public:
    explicit Byes(int ran) : times(ran) {}
    int teamRuns() const override { return times; }
    int ran() const override { return times; }
};

class Out : public Ball {
public:
    int teamRuns() const override { return 0; }
    bool isOut() const override { return true; }
};

class Innings {
    static constexpr int ballsInOver = 6;
    vector<string> players;
    int overs, target;
    vector<shared_ptr<Ball>> balls;
    vector<int> made;
    int runs, wickets, counted;
    size_t facing, other, upcoming;

    void start() {
        runs = wickets = counted = 0;
        made.assign(players.size(), 0);
        facing = 0;
        other = 1;
        upcoming = 2;
    }

    void apply(const Ball& ball) {
        size_t faced = facing;
        runs += ball.teamRuns();
        made[faced] += ball.batterRuns();
        if (ball.ran() % 2 == 1) swap(facing, other);
        if (ball.isOut()) {
            wickets++;
            (facing == faced ? facing : other) = upcoming++;
        }
        if (ball.counts() && ++counted % ballsInOver == 0) swap(facing, other);
    }

public:
    Innings(const vector<string>& players, int overs, int target) : players(players), overs(overs), target(target) {
        start();
    }

    bool bowl(shared_ptr<Ball> ball) {
        if (result() != "playing") return false;
        balls.push_back(ball);
        apply(*ball);
        return true;
    }

    bool undo() {
        if (balls.empty()) return false;
        balls.pop_back();
        start();
        for (const auto& ball : balls) apply(*ball);
        return true;
    }

    string result() const {
        if (target > 0 && runs >= target) return "target";
        if (wickets == (int)players.size() - 1) return "all-out";
        return counted == overs * ballsInOver ? "overs-done" : "playing";
    }

    string score() const {
        return to_string(runs) + "/" + to_string(wickets) + " " + to_string(counted / ballsInOver) + "." +
               to_string(counted % ballsInOver);
    }

    vector<string> batting() const {
        vector<string> names;
        for (size_t i : {facing, other}) {
            if (i < players.size()) names.push_back(players[i]);
        }
        return names;
    }

    int runsOf(const string& player) const {
        auto at = find(players.begin(), players.end(), player);
        return at == players.end() ? -1 : made[at - players.begin()];
    }

    int extras() const { return runs - accumulate(made.begin(), made.end(), 0); }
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
