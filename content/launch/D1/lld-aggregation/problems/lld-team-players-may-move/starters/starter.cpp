#include <bits/stdc++.h>
using namespace std;

class Team;

class Player {
public:
    explicit Player(string name) {} // TODO
    string name() const { return ""; }
    void score(int n) {}
    int goals() const { return 0; }
    Team* team() const { return nullptr; }
};

class Team {
public:
    Team(string name, int places) {}
    string name() const { return ""; }
    bool sign(shared_ptr<Player> player) { return false; }
    bool release(shared_ptr<Player> player) { return false; }
    vector<string> players() const { return {}; }
    int goals() const { return 0; }
    void disband() {}
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Player>> players;
    map<string, shared_ptr<Team>> teams;
    while (q--) {
        string name, a, b;
        cin >> name >> a;
        bool both = name == "sign" || name == "release";
        if (both || name == "team" || name == "score") cin >> b;
        if (name == "player") {
            if (players.count(a)) cout << "taken\n";
            else players[a] = make_shared<Player>(a);
            continue;
        }
        if (name == "team") {
            if (teams.count(a)) cout << "taken\n";
            else teams[a] = make_shared<Team>(a, stoi(b));
            continue;
        }
        bool onPlayer = name == "score" || name == "where" || name == "scored";
        if ((!onPlayer && !teams.count(a)) || ((onPlayer || both) && !players.count(both ? b : a))) {
            cout << "unknown\n";
            continue;
        }
        if (name == "sign") cout << (teams[a]->sign(players[b]) ? "yes\n" : "no\n");
        else if (name == "release") cout << (teams[a]->release(players[b]) ? "yes\n" : "no\n");
        else if (name == "score") players[a]->score(stoi(b));
        else if (name == "where") cout << (players[a]->team() ? players[a]->team()->name() : "free") << "\n";
        else if (name == "scored") cout << players[a]->goals() << "\n";
        else if (name == "goals") cout << teams[a]->goals() << "\n";
        else if (name == "players") {
            vector<string> names = teams[a]->players();
            if (names.empty()) cout << "-";
            for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
            cout << "\n";
        } else {
            teams[a]->disband();
            teams.erase(a);
        }
    }
}
