#include <bits/stdc++.h>
using namespace std;

pair<int, int> countShapes(const vector<int>& p, int m) {
    int n = p.size();
    vector<int> before(n, -1), after(n, -1), last(100001, -1);
    for (int i = 0; i < n; i++) {
        if (last[p[i]] >= 0) before[i] = last[p[i]], after[last[p[i]]] = i;
        last[p[i]] = i;
    }
    const long long mods[2] = {998244353, 1004535809}, bases[2] = {135791, 246809};
    vector<long long> powers[2];
    for (int k = 0; k < 2; k++) {
        powers[k].assign(n + 1, 1);
        for (int i = 1; i <= n; i++) powers[k][i] = powers[k][i - 1] * bases[k] % mods[k];
    }
    long long total[2] = {0, 0};
    for (int j = 0; j < m; j++)
        if (before[j] >= 0)
            for (int k = 0; k < 2; k++) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
    vector<long long> keys;
    for (int l = 0; l + m <= n; l++) {
        long long first = total[0] * powers[0][n - l] % mods[0];
        long long second = total[1] * powers[1][n - l] % mods[1];
        keys.push_back(first << 31 | second);  // viz: window
        if (l + m == n) break;
        int x = after[l], j = l + m;
        for (int k = 0; k < 2; k++) {
            if (x >= 0 && x < j) total[k] = (total[k] - (x - l) * powers[k][x] % mods[k] + mods[k]) % mods[k];
            if (before[j] > l) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
        }
    }
    sort(keys.begin(), keys.end());
    int shapes = 0, best = 0, run = 0;
    for (size_t i = 0; i < keys.size(); i++) {
        run++;
        if (i + 1 == keys.size() || keys[i + 1] != keys[i]) {
            shapes++;
            best = std::max(best, run);
            run = 0;
        }
    }
    return {shapes, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> p(n);
    for (int& v : p) cin >> v;
    auto [shapes, best] = countShapes(p, m);
    cout << shapes << ' ' << best << '\n';
    return 0;
}
