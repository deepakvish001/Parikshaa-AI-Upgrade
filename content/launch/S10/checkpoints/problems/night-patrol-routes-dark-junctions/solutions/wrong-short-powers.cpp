#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
typedef vector<vector<long long>> Matrix;
// roads {u, v} from u to v, dark {t, x}. Return the number of routes modulo 10^9 + 7.
long long countRoutes(int n, const vector<pair<int, int>>& roads, vector<pair<long long, int>> dark, long long total) {
    vector<Matrix> power(1, Matrix(n, vector<long long>(n, 0)));
    for (auto [u, v] : roads) power[0][u - 1][v - 1] = 1;
    while ((total >> power.size()) > 0 && power.size() < 31) {
        const Matrix& last = power.back();
        Matrix next_one(n, vector<long long>(n, 0));
        for (int i = 0; i < n; i++)
            for (int h = 0; h < n; h++)
                for (int j = 0; j < n; j++) next_one[i][j] = (next_one[i][j] + last[i][h] * last[h][j]) % MOD;
        power.push_back(next_one);
    }
    sort(dark.begin(), dark.end());
    dark.push_back({total, 0});
    vector<long long> ways(n, 0);
    ways[0] = 1;
    long long now = 0;
    for (auto [t, x] : dark) {
        long long gap = t - now;
        for (int j = 0; gap > 0; j++, gap >>= 1) { if (j >= 31) break;
            if (!(gap & 1)) continue;
            vector<long long> moved(n, 0);
            for (int a = 0; a < n; a++)
                for (int b = 0; b < n; b++) moved[b] = (moved[b] + ways[a] * power[j][a][b]) % MOD;
            ways = moved;
        }
        now = t;
        if (x) ways[x - 1] = 0;  // viz: dark
    }
    long long routes = accumulate(ways.begin(), ways.end(), 0LL) % MOD;  // viz: finish
    return routes;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k;
    long long total;
    cin >> n >> m >> k >> total;
    vector<pair<int, int>> roads(m);
    for (auto& r : roads) cin >> r.first >> r.second;
    vector<pair<long long, int>> dark(k);
    for (auto& d : dark) cin >> d.first >> d.second;
    cout << countRoutes(n, roads, dark, total) << '\n';
    return 0;
}
