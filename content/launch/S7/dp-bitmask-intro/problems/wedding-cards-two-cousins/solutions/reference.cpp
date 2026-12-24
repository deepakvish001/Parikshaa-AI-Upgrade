#include <bits/stdc++.h>
using namespace std;

int laterReturn(int n, const vector<vector<int>>& t) {
    const int INF = 1000000000;
    int size = 1 << n;
    vector<vector<int>> dp(size, vector<int>(n, INF));
    for (int i = 0; i < n; i++) dp[1 << i][i] = t[0][i + 1];
    vector<int> trip(size, 0);
    for (int mask = 1; mask < size; mask++) {
        int best = INF;
        for (int last = 0; last < n; last++) {
            int here = dp[mask][last];
            if (here == INF) continue;
            const vector<int>& row = t[last + 1];  // viz: ride
            best = min(best, here + row[0]);
            for (int j = 0; j < n; j++) {
                if (mask >> j & 1) continue;
                int& slot = dp[mask | 1 << j][j];
                slot = min(slot, here + row[j + 1]);
            }
        }
        trip[mask] = best;
    }
    int answer = INF;
    for (int m = 0; m < size; m++) answer = min(answer, max(trip[m], trip[size - 1 - m]));
    return answer;
}

int main() {
    int n;
    cin >> n;
    vector<vector<int>> t(n + 1, vector<int>(n + 1));
    for (auto& row : t)
        for (int& x : row) cin >> x;
    cout << laterReturn(n, t) << '\n';
    return 0;
}
