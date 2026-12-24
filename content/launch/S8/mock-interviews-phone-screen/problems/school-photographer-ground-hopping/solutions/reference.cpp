#include <bits/stdc++.h>
using namespace std;

// Match i runs from start[i] to end[i]; g minutes are needed between two matches.
int mostMatches(int n, int g, const vector<int>& start, const vector<int>& end) {
    vector<pair<int, int>> games(n);
    for (int i = 0; i < n; i++) games[i] = {end[i], start[i]};
    sort(games.begin(), games.end());
    int taken = 0;
    long long freeAt = 0;
    for (auto& [finish, begin] : games) {
        if (begin >= freeAt) {  // viz: look
            taken++;
            freeAt = (long long)finish + g;  // viz: take
        }
    }
    return taken;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g;
    cin >> n >> g;
    vector<int> start(n), end(n);
    for (int i = 0; i < n; i++) cin >> start[i] >> end[i];
    cout << mostMatches(n, g, start, end) << '\n';
    return 0;
}
