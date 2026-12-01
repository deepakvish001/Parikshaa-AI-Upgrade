#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    vector<int> scores;
};

long long totalOf(const Player& p) {
    long long total = 0;
    for (int s : p.scores) total += s;
    return total;
}

// Wrong: compares double averages with >=. 161 / 2 and 322 / 4 are both exactly 80.5,
// so >= moves best to the later player and the LAST one wins the tie.
int bestPlayer(const vector<Player>& players) {
    int best = 0;
    for (int i = 1; i < (int)players.size(); i++) {
        double a = (double)totalOf(players[i]) / players[i].scores.size();
        double b = (double)totalOf(players[best]) / players[best].scores.size();
        if (a >= b) best = i;
    }
    return best;
}

long long avgHundredths(const Player& p) {
    long long k = p.scores.size();
    return (200 * totalOf(p) + k) / (2 * k);
}

int main() {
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
    printf("%s %lld.%02lld\n", players[b].name.c_str(), h / 100, h % 100);
    return 0;
}
