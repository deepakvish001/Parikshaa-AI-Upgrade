#include <bits/stdc++.h>
using namespace std;

pair<int, int> champion(int n, const vector<string>& grid) {
    pair<int, int> best(-1, -1);
    int team = 0;
    for (int i = 0; i < n; i++) {
        int wins = 0, draws = 0;
        for (char ch : grid[i]) {
            if (ch == 'W') wins++;
            if (ch == 'D') draws++;
        }
        int points = 3 * wins + draws;  // viz: row
        if (make_pair(points, wins) >= best) {
            best = {points, wins};
            team = i + 1;
        }
    }
    return {team, best.first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> grid(n);
    for (auto& row : grid) cin >> row;
    auto [team, points] = champion(n, grid);
    cout << team << ' ' << points << '\n';
    return 0;
}
