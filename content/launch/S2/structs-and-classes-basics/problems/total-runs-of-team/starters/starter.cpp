#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    char team;
    int runs;
};

// Return the total runs of all players of team t ('A' or 'B').
long long teamTotal(const vector<Player>& players, char t) {
    // TODO: your code here
    return 0;
}

// Return "TIE" if the totals are equal. Otherwise return the name of the
// top scorer of the winning team (the first one on a tie).
string winnerLine(const vector<Player>& players, long long totalA, long long totalB) {
    // TODO: your code here
    return "TIE";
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
    cout << sa << ' ' << sb << '\n' << line << '\n';
    return 0;
}
