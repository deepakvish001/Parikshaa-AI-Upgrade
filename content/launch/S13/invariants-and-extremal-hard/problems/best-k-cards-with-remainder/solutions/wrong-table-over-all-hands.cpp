#include <bits/stdc++.h>
using namespace std;

const long long NONE = 1e18;

// table[c][r]: the least cost of c items whose remainders add to r; items: {remainder, cost}
vector<vector<long long>> swapTable(const vector<pair<int, long long>>& items, int m) {
    vector<vector<long long>> table(m, vector<long long>(m, NONE));
    table[0][0] = 0;
    for (auto [residue, cost] : items) {
        for (int c = m - 1; c > 0; c--) {
            for (int r = 0; r < m; r++) {
                int from = r >= residue ? r - residue : r - residue + m;
                long long x = table[c - 1][from] + cost;
                if (table[c - 1][from] < NONE && x < table[c][r]) table[c][r] = x;
            }
        }
    }
    return table;
}

// Return {true, the largest total}, or {false, 0} when no k cards have the remainder r.
pair<bool, long long> bestTotal(vector<long long> a, int k, int m, int r) {
    int n = a.size();
    vector<vector<long long>> most(k + 1, vector<long long>(m, -NONE));
    most[0][0] = 0;
    for (int i = 0; i < n; i++) {
        int rest = ((a[i] % m) + m) % m;
        for (int c = min(k, i + 1); c > 0; c--) {
            for (int x = 0; x < m; x++) {
                long long before = most[c - 1][x];
                int y = (x + rest) % m;
                if (before > -NONE && before + a[i] > most[c][y]) most[c][y] = before + a[i];
            }
        }
    }
    if (n > 0) return {most[k][r] > -NONE, most[k][r]};
    long long total = 0;
    vector<pair<int, long long>> inside, outside;
    vector<int> keptIn(m, 0), keptOut(m, 0);
    for (int i = k - 1; i >= 0; i--) {
        total += a[i];
        int rest = ((a[i] % m) + m) % m;
        if (keptIn[rest] < m - 1) {
            keptIn[rest]++;
            inside.push_back({rest, a[i]});  // viz: keep
        }
    }
    for (int i = k; i < n; i++) {
        int rest = ((a[i] % m) + m) % m;
        if (keptOut[rest] < m - 1) {
            keptOut[rest]++;
            outside.push_back({rest, -a[i]});
        }
    }
    auto out = swapTable(inside, m), into = swapTable(outside, m);
    long long best = NONE;
    for (int c = 0; c < m; c++) {
        for (int x = 0; x < m; x++) {
            int back = (((r - total + x) % m) + m) % m;
            if (out[c][x] < NONE && into[c][back] < NONE) best = min(best, out[c][x] + into[c][back]);
        }
    }
    if (best == NONE) return {false, 0};
    return {true, total - best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k, m, r;
    cin >> n >> k >> m >> r;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    auto [found, total] = bestTotal(a, k, m, r);
    if (found) cout << total << '\n';
    else cout << "IMPOSSIBLE\n";
    return 0;
}
