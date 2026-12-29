#include <bits/stdc++.h>
using namespace std;

enum class Status { SCHEDULED, PLAYING, EXTRA_TIME, SHOOTOUT, FINISHED, ABANDONED };

class Match {
    struct Count {
        int home = 0, away = 0;
        bool level() const { return home == away; }
        string text() const { return to_string(home) + "-" + to_string(away); }
    };
    string home, away;
    bool knockout;
    Status now = Status::SCHEDULED;
    Count goals, shots;

    bool change(const string& team, int by) {
        bool running = now == Status::PLAYING || now == Status::EXTRA_TIME || now == Status::SHOOTOUT;
        if (!running || (team != home && team != away)) return false;
        Count& count = now == Status::SHOOTOUT ? shots : goals;
        int& side = team == home ? count.home : count.away;
        if (side + by < 0) return false;
        side += by;
        return true;
    }

public:
    Match(string home, string away, bool knockout) : home(move(home)), away(move(away)), knockout(knockout) {}
    Status status() const { return now; }
    vector<Status> allowed() const {
        vector<Status> found;
        switch (now) {
            case Status::SCHEDULED: found = {Status::PLAYING}; break;
            case Status::PLAYING: found = {knockout && goals.level() ? Status::EXTRA_TIME : Status::FINISHED}; break;
            case Status::EXTRA_TIME: found = {goals.level() ? Status::SHOOTOUT : Status::FINISHED}; break;
            case Status::SHOOTOUT: if (!shots.level()) found = {Status::FINISHED}; break;
            default: return found;
        }
        found.push_back(Status::ABANDONED);
        return found;
    }
    bool moveTo(Status status) {
        auto open = allowed();
        if (find(open.begin(), open.end(), status) == open.end()) return false;
        now = status;
        return true;
    }
    bool goal(const string& team) { return change(team, 1); }
    bool cancelGoal(const string& team) { return change(team, -1); }
    string score() const { return goals.text(); }
    string shootout() const { return shots.text(); }
    string winner() const {
        const Count& deciding = goals.level() ? shots : goals;
        if (now != Status::FINISHED || deciding.level()) return "-";
        return deciding.home > deciding.away ? home : away;
    }
};

// ---- The program around your class. ----
int main() {
    const vector<string> names = {"SCHEDULED", "PLAYING", "EXTRA_TIME", "SHOOTOUT", "FINISHED", "ABANDONED"};
    map<string, shared_ptr<Match>> matches;
    int q;
    cin >> q;
    while (q--) {
        string command, id, a, b;
        cin >> command >> id;
        if (command == "league" || command == "knockout") {
            cin >> a >> b;
            matches[id] = make_shared<Match>(a, b, command == "knockout");
            continue;
        }
        Match& match = *matches[id];
        if (command == "show") {
            cout << names[static_cast<int>(match.status())] << " " << match.score() << " " << match.shootout() << " "
                 << match.winner() << "\n";
        } else if (command == "allowed") {
            auto&& got = match.allowed();
            string text;
            for (Status s : got) text += (text.empty() ? "" : " ") + names[static_cast<int>(s)];
            cout << (text.empty() ? "-" : text) << "\n";
            got.clear();
        } else {
            cin >> a;
            bool done = command == "goal"     ? match.goal(a)
                        : command == "cancel" ? match.cancelGoal(a)
                                              : match.moveTo(static_cast<Status>(find(names.begin(), names.end(), a) - names.begin()));
            cout << (done ? "yes" : "no") << "\n";
        }
    }
}
