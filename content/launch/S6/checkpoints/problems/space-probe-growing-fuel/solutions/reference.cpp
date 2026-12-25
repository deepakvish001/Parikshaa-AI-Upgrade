#include <bits/stdc++.h>
using namespace std;

static int rootOf(vector<int>& par, int x) {
    while (par[x] != x) {
        par[x] = par[par[x]];
        x = par[x];
    }
    return x;
}

// f[i] is the fuel of planet i (index 0 unused); lanes are {u, v, d}; missions are {s, p}.
vector<long long> finalFuel(const vector<int>& f, vector<array<int, 3>> lanes, const vector<pair<int, int>>& missions) {
    int n = (int)f.size() - 1, size = n + 1, all = 2 * n + 1;
    const long long INF = 1LL << 60;
    vector<int> par(all), up(all);
    vector<long long> total(all, 0), gate(all, INF);
    for (int i = 0; i < all; i++) par[i] = up[i] = i;
    for (int i = 1; i <= n; i++) total[i] = f[i];
    sort(lanes.begin(), lanes.end(), [](const array<int, 3>& a, const array<int, 3>& b) { return a[2] < b[2]; });
    for (auto& e : lanes) {
        int a = rootOf(par, e[0]), b = rootOf(par, e[1]);
        if (a == b) continue;
        total[size] = total[a] + total[b];  // viz: merge
        for (int c : {a, b}) {
            par[c] = size;
            up[c] = size;
            gate[c] = e[2];
        }
        size++;
    }
    vector<vector<int>> jumps(16, vector<int>(size));
    vector<vector<long long>> worst(16, vector<long long>(size));
    for (int x = 0; x < size; x++) {
        jumps[0][x] = up[x];
        worst[0][x] = gate[x] < INF ? gate[x] - total[x] : INF;
    }
    for (int k = 1; k < 16; k++)
        for (int x = 0; x < size; x++) {
            int y = jumps[k - 1][x];
            jumps[k][x] = jumps[k - 1][y];
            worst[k][x] = std::max(worst[k - 1][x], worst[k - 1][y]);
        }
    vector<long long> out;
    for (auto [s, p] : missions) {
        int x = s;
        for (int k = 15; k >= 0; k--)
            if (worst[k][x] <= p) x = jumps[k][x];
        out.push_back(p + total[x]);  // viz: answer
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> f(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> f[i];
    vector<array<int, 3>> lanes(m);
    for (auto& e : lanes) cin >> e[0] >> e[1] >> e[2];
    vector<pair<int, int>> missions(q);
    for (auto& s : missions) cin >> s.first >> s.second;
    for (long long x : finalFuel(f, lanes, missions)) cout << x << '\n';
    return 0;
}
