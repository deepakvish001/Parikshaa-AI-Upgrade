#include <bits/stdc++.h>
using namespace std;

// a, b: cells {row, column, value}. Return the non-zero cells of C, sorted.
vector<array<long long, 3>> multiply(int r, int m, int c, const vector<array<int, 3>>& a, const vector<array<int, 3>>& b) {
    vector<vector<pair<int, int>>> bRows(m + 1), aRows(r + 1);
    for (const auto& x : b) bRows[x[0]].push_back({x[1], x[2]});
    for (const auto& x : a) aRows[x[0]].push_back({x[1], x[2]});
    vector<long long> acc(c + 1, 0);
    vector<char> seen(c + 1, 0);
    vector<int> touched;
    vector<array<long long, 3>> result;
    for (int i = 1; i <= r; i++) {
        touched.clear();
        for (auto [k, v] : aRows[i]) {
            for (auto [j, w] : bRows[k]) {
                if (!seen[j]) {
                    seen[j] = 1;
                    touched.push_back(j);
                }
                acc[j] += (long long)v * w;  // viz: add
            }
        }
        sort(touched.begin(), touched.end());
        for (int j : touched) {
            if (acc[j] != 0) result.push_back({i, j, acc[j]});
            acc[j] = 0;
            seen[j] = 0;
        }
    }
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int r, m, c, p, q;
    cin >> r >> m >> c >> p >> q;
    vector<array<int, 3>> a(p), b(q);
    for (auto& x : a) cin >> x[0] >> x[1] >> x[2];
    for (auto& x : b) cin >> x[0] >> x[1] >> x[2];
    auto result = multiply(r, m, c, a, b);
    cout << result.size() << '\n';
    for (const auto& x : result) cout << x[0] << ' ' << x[1] << ' ' << x[2] << '\n';
    return 0;
}
