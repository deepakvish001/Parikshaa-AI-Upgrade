#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    char team;
    int runs;
};

long long teamTotal(const vector<Player>& players, char t) {
    long long total = 0;
    for (const Player& p : players)
        if (p.team == t) total += p.runs;
    return total;
}

// Wrong: finds the winning team, but then never compares players[i].team with it.
// It prints the top scorer of the whole match, who may play for the losing team.
string winnerLine(const vector<Player>& players, long long totalA, long long totalB) {
    if (totalA == totalB) return "TIE";
    int best = 0;
    for (int i = 1; i < (int)players.size(); i++)
        if (players[i].runs > players[best].runs) best = i;
    return players[best].name;
}

int main() {
    int n;
    cin >> n;
    vector<Player> players(n);
    for (int i = 0; i < n; i++) cin >> players[i].name >> players[i].team >> players[i].runs;
    long long sa = teamTotal(players, 'A');
    long long sb = teamTotal(players, 'B');
    cout << sa << ' ' << sb << '\n' << winnerLine(players, sa, sb) << '\n';
    return 0;
}
