#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    int runs;
    int wickets;
    int score() const { return runs + 20 * wickets; }
};

// One pass, three bests. Strict > keeps the first player on every tie.
string pickTeam(const vector<Player>& players) {
    int bat = -1, bowl = -1, allr = -1;  // indices, fresh for every test case
    for (int i = 0; i < (int)players.size(); i++) {
        const Player& p = players[i];
        if (bat == -1 || p.runs > players[bat].runs) {
            bat = i;  // viz: bat
        }
        if (p.wickets > 0 && (bowl == -1 || p.wickets > players[bowl].wickets)) {
            bowl = i;  // viz: bowl
        }
        if (allr == -1 || p.score() > players[allr].score()) {
            allr = i;  // viz: all
        }
    }
    string bowler = bowl == -1 ? "NONE" : players[bowl].name;
    return players[bat].name + " " + bowler + " " + players[allr].name;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<Player> players(n);
        for (auto& p : players) cin >> p.name >> p.runs >> p.wickets;
        string line = pickTeam(players);
        out += line + '\n';  // viz: print
    }
    cout << out;
    return 0;
}
