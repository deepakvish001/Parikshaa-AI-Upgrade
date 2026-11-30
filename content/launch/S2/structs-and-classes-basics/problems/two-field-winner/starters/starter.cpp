#include <bits/stdc++.h>
using namespace std;

struct Runner {
    string name;
    int points;
    int time;
};

// Return true when runner a is strictly better than runner b:
// more points, or equal points and a smaller time.
bool beats(const Runner& a, const Runner& b) {
    // TODO: your code here
    return false;
}

// Return the index of the winner. On a full tie, the first runner wins.
int winnerIndex(const vector<Runner>& runners) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Runner> runners(n);
    for (int i = 0; i < n; i++) cin >> runners[i].name >> runners[i].points >> runners[i].time;
    int w = winnerIndex(runners);
    cout << runners[w].name << '\n';
    return 0;
}
