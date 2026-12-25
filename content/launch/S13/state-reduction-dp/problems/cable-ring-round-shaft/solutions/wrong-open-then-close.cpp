#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> bend(n);
    for (auto& w : bend) cin >> w;
    vector<vector<long long>> cost(n, vector<long long>(m)), at = cost;
    vector<vector<int>> from(n, vector<int>(m));
    for (auto& row : cost) for (auto& c : row) cin >> c;
    at[0] = cost[0];
    for (int i = 1; i < n; i++) {
        vector<long long> soft = at[i - 1];
        vector<int> who(m);
        iota(who.begin(), who.end(), 0);
        for (int x = 1; x < m; x++) if (soft[x - 1] + bend[i - 1] < soft[x]) soft[x] = soft[x - 1] + bend[i - 1], who[x] = who[x - 1];
        for (int x = m - 2; x >= 0; x--) if (soft[x + 1] + bend[i - 1] < soft[x]) soft[x] = soft[x + 1] + bend[i - 1], who[x] = who[x + 1];
        for (int x = 0; x < m; x++) at[i][x] = soft[x] + cost[i][x], from[i][x] = who[x];
    }
    long long best = LLONG_MAX;
    // the start of every end is known, so close each of these m routes
    for (int e = 0; e < m; e++) {
        int x = e;
        for (int i = n - 1; i > 0; i--) x = from[i][x];
        best = min(best, at[n - 1][e] + bend[n - 1] * abs(e - x));
    }
    cout << best << '\n';
}
