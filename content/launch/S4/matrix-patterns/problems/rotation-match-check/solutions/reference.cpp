#include <bits/stdc++.h>
using namespace std;

// How many cells of the turned stencil differ from the picture.
int countDiff(const vector<string>& cur, const vector<string>& want) {
    int n = cur.size(), diff = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (cur[i][j] != want[i][j]) diff++;
    return diff;
}

// In place: transpose, then reverse each row. That is 1 clockwise quarter turn.
void rotateClockwise(vector<string>& g) {
    int n = g.size();
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) swap(g[i][j], g[j][i]);
    for (int i = 0; i < n; i++) reverse(g[i].begin(), g[i].end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> cur(n), want(n);
    for (auto& row : cur) cin >> row;
    for (auto& row : want) cin >> row;
    int ans = -1;
    // Try 0, 90, 180, 270 in this order, so the first match is the smallest turn.
    for (int step = 0; step < 4; step++) {
        int deg = 90 * step;
        int diff = countDiff(cur, want);  // viz: check
        if (diff == 0) {
            ans = deg;
            break;
        }
        rotateClockwise(cur);  // viz: turn
    }
    cout << ans << "\n";
    return 0;
}
