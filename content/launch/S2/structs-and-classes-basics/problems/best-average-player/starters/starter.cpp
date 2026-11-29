#include <bits/stdc++.h>
using namespace std;

struct Player {
    string name;
    vector<int> scores;
};

// Return the sum of p.scores.
long long totalOf(const Player& p) {
    // TODO: your code here
    return 0;
}

// Return the index of the player with the best average.
// Two averages that are equal as fractions are a tie: return the first such player.
int bestPlayer(const vector<Player>& players) {
    // TODO: your code here
    return 0;
}

// Return the average of p.scores times 100, rounded half up to a whole number.
// Example: scores 1 0 0 0 0 0 0 0 have average 0.125, so return 13.
long long avgHundredths(const Player& p) {
    // TODO: your code here
    return 0;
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
    cout << players[b].name << ' ' << h / 100 << '.' << cents << '\n';
    return 0;
}
