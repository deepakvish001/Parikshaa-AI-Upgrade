#include <bits/stdc++.h>
using namespace std;

using Table = vector<vector<long long>>;

static Table joinTables(const Table& a, const Table& b) {
    int n = a.size();
    Table c(n, vector<long long>(n, LLONG_MAX / 4));
    for (int i = 0; i < n; i++)
        for (int k = 0; k < n; k++)
            for (int j = 0; j < n; j++) c[i][j] = min(c[i][j], a[i][k] + b[k][j]);
    return c;
}

static bool pays(const Table& t) {
    for (int i = 0; i < (int)t.size(); i++)
    {
        if (t[i][i] < 0) return true;
        for (int j = 0; j < (int)t.size(); j++)
            if (i != j && t[i][j] + t[j][i] <= 0) return true;
    }
    return false;
}

int shortestRing(int n, const vector<array<int, 3>>& trades) {
    const long long INF = 1000000000000000LL;
    Table one(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) one[i][i] = 0;
    for (const auto& [u, v, w] : trades) one[u - 1][v - 1] = min<long long>(one[u - 1][v - 1], w);
    vector<Table> powers = {one};
    while ((1 << powers.size()) <= n) {
        powers.push_back(joinTables(powers.back(), powers.back()));  // viz: double
    }
    Table current(n, vector<long long>(n, INF));
    for (int i = 0; i < n; i++) current[i][i] = 0;
    int used = 0;
    for (int bit = (int)powers.size() - 1; bit >= 0; bit--) {
        int step = 1 << bit;
        Table candidate = joinTables(current, powers[bit]);  // viz: test
        if (!pays(candidate)) {
            current = candidate;
            used += step;  // viz: keep
        }
    }
    return used < n ? used + 1 : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> trades(m);
    for (auto& t : trades) cin >> t[0] >> t[1] >> t[2];
    cout << shortestRing(n, trades) << '\n';
    return 0;
}
