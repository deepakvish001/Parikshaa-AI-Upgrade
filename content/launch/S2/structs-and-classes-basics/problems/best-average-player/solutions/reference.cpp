#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    vector<int> scores;
};

// The sum of one player's scores. It can reach 10^11, so it is long long.
long long totalOf(const Player& p) {
    long long total = 0;
    for (int s : p.scores) total += s;
    return total;
}

// Compare averages exactly: cur / k > bestTotal / bk  is the same as  cur * bk > bestTotal * k.
// Strict > keeps the first player on a tie.
int bestPlayer(const vector<Player>& players) {
    int best = 0;
    long long bestTotal = totalOf(players[0]);
    for (int i = 1; i < (int)players.size(); i++) {
        long long cur = totalOf(players[i]);
        long long k = players[i].scores.size();
        long long bk = players[best].scores.size();
        if (cur * bk > bestTotal * k) {  // viz: check
            best = i;  // viz: move
            bestTotal = cur;
        }
    }
    return best;
}

// The average times 100, rounded half up: (200 * total + k) / (2 * k), all in integers.
long long avgHundredths(const Player& p) {
    long long k = p.scores.size();
    return (200 * totalOf(p) + k) / (2 * k);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Player> players(n);
    for (int i = 0; i < n; i++) {
        int k;
        cin >> players[i].name >> k;
        players[i].scores.resize(k);
        for (int j = 0; j < k; j++) cin >> players[i].scores[j];
    }
    int b = bestPlayer(players);
    long long h = avgHundredths(players[b]);
    string cents = to_string(h % 100);
    if (cents.size() < 2) cents = "0" + cents;
    string line = players[b].name + " " + to_string(h / 100) + "." + cents;
    cout << line << '\n';  // viz: print
    return 0;
}
