#include <bits/stdc++.h>
using namespace std;

enum class Status { SCHEDULED, PLAYING, EXTRA_TIME, SHOOTOUT, FINISHED, ABANDONED };

class Match {
public:
    Match(string home, string away, bool knockout) {} // TODO
    Status status() const { return Status::SCHEDULED; }
    vector<Status> allowed() const { return {}; }
    bool moveTo(Status status) { return false; }
    bool goal(const string& team) { return false; }
    bool cancelGoal(const string& team) { return false; }
    string score() const { return "0-0"; }
    string shootout() const { return "0-0"; }
    string winner() const { return "-"; }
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
