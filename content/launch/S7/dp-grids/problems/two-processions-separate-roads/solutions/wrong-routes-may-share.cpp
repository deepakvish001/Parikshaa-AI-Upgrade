#include <bits/stdc++.h>
using namespace std;

// boxes[i][j] is the money at the crossing in row i, column j. Return the best total.
int bestDonations(const vector<vector<int>>& boxes) {
    int n = boxes.size(), m = boxes[0].size();
    const int none = -1000000000;
    vector<vector<int>> best(n + 1, vector<int>(n + 1, none));
    best[1][1] = boxes[0][0];
    for (int step = 1; step < n + m - 2; step++) {
        vector<vector<int>> next(n + 1, vector<int>(n + 1, none));
        int first = max(0, step - m + 1), last = min(n - 1, step);
        for (int a = first; a <= last; a++) {
            for (int b = a; b <= last; b++) {
                int top = step == 1 ? best[1][1]
                                    : max({best[a + 1][b + 1], best[a][b + 1], best[a + 1][b], best[a][b]});
                next[a + 1][b + 1] = top + boxes[a][step - a] + (a == b ? 0 : boxes[b][step - b]);  // viz: pair
            }
        }
        best = next;
    }
    int top = none;
    for (auto& row : best)
        for (int v : row) top = max(top, v);
    return top + boxes[n - 1][m - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<vector<int>> boxes(n, vector<int>(m));
    for (auto& row : boxes)
        for (int& x : row) cin >> x;
    cout << bestDonations(boxes) << '\n';
    return 0;
}
