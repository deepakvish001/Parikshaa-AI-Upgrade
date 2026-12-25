#include <bits/stdc++.h>
using namespace std;

long long bestFestival(int n, int walk, const vector<array<int, 3>>& joy) {
    const long long NONE = -1000000000000LL;
    long long dp[8][3];
    for (auto& row : dp) row[0] = row[1] = row[2] = NONE;
    for (int h = 0; h < 3; h++) dp[1 << h][h] = joy[0][h];
    for (int i = 1; i < n; i++) {
        long long next[8][3];
        for (auto& row : next) row[0] = row[1] = row[2] = NONE;
        for (int h = 0; h < 3; h++) {
            for (int mask = 1; mask < 8; mask++) {
                for (int from = 0; from < 3; from++) {
                    long long value = dp[mask][from] - (from != h ? walk : 0) + joy[i][h];
                    long long& cell = next[mask | (1 << h)][h];
                    cell = max(cell, value);  // viz: hall
                }
            }
        }
        for (int mask = 0; mask < 8; mask++)
            for (int h = 0; h < 3; h++) dp[mask][h] = next[mask][h];
    }
    return max({dp[7][0], dp[7][1], dp[7][2]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, walk;
    cin >> n >> walk;
    vector<array<int, 3>> joy(n);
    for (auto& row : joy) cin >> row[0] >> row[1] >> row[2];
    cout << bestFestival(n, walk, joy) << '\n';
    return 0;
}
