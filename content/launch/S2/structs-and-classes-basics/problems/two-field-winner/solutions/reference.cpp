#include <bits/stdc++.h>
using namespace std;

struct Runner {
    string name;
    int points;
    int time;
};

// True when runner a is strictly better than runner b.
bool beats(const Runner& a, const Runner& b) {
    if (a.points != b.points) return a.points > b.points;
    return a.time < b.time;
}

// Keep the index of the best runner. A full tie never moves best, so the first one stays.
int winnerIndex(const vector<Runner>& runners) {
    int best = 0;
    for (int i = 1; i < (int)runners.size(); i++) {
        int pts = runners[i].points;
        int sec = runners[i].time;
        if (beats(runners[i], runners[best])) {  // viz: check
            best = i;  // viz: move
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Runner> runners(n);
    for (int i = 0; i < n; i++) cin >> runners[i].name >> runners[i].points >> runners[i].time;
    int w = winnerIndex(runners);
    cout << runners[w].name << '\n';  // viz: print
    return 0;
}
