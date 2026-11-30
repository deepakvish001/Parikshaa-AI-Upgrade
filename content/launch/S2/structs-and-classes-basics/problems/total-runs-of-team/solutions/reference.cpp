#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    char team;
    int runs;
};

// Add the runs of every player of team t. The total can pass 2^31 - 1, so it is long long.
long long teamTotal(const vector<Player>& players, char t) {
    long long total = 0;
    for (const Player& p : players) {
        if (p.team == t) {
            int r = p.runs;
            total += r;  // viz: add
        }
    }
    return total;
}

// Equal totals: no winner. Else the top scorer of the winning team, first one on a tie.
string winnerLine(const vector<Player>& players, long long totalA, long long totalB) {
    if (totalA == totalB) return "TIE";
    char win = totalA > totalB ? 'A' : 'B';
    int best = -1;
    for (int i = 0; i < (int)players.size(); i++) {
        if (players[i].team == win) {
            int r = players[i].runs;
            if (best == -1 || r > players[best].runs) {
                best = i;  // viz: move
            }
        }
    }
    return players[best].name;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Player> players(n);
    for (int i = 0; i < n; i++) cin >> players[i].name >> players[i].team >> players[i].runs;
    long long sa = teamTotal(players, 'A');
    long long sb = teamTotal(players, 'B');
    string line = winnerLine(players, sa, sb);
    cout << sa << ' ' << sb << '\n' << line << '\n';  // viz: print
    return 0;
}
