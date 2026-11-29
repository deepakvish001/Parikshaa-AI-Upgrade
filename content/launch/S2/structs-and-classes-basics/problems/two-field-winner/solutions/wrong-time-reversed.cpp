#include <bits/stdc++.h>
using namespace std;

struct Runner {
    string name;
    int points;
    int time;
};

// Wrong: on equal points it prefers the LARGER time, as if time were a score to maximise.
bool beats(const Runner& a, const Runner& b) {
    if (a.points != b.points) return a.points > b.points;
    return a.time > b.time;
}

int winnerIndex(const vector<Runner>& runners) {
    int best = 0;
    for (int i = 1; i < (int)runners.size(); i++)
        if (beats(runners[i], runners[best])) best = i;
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<Runner> runners(n);
    for (int i = 0; i < n; i++) cin >> runners[i].name >> runners[i].points >> runners[i].time;
    cout << runners[winnerIndex(runners)].name << '\n';
    return 0;
}
