#include <bits/stdc++.h>
using namespace std;

// tunnels[d - 1] = {u, v} of day d, miners holds {a, b}. Return the answers.
vector<int> lampDays(int n, const vector<pair<int, int>>& tunnels, const vector<pair<int, int>>& miners) {
    int m = tunnels.size(), q = miners.size();
    vector<int> lo(q, 1), hi(q, m + 1);  // day m + 1 means never
    vector<int> up(n + 1), side(n + 1), many(n + 1), odd(n + 1);
    auto root = [&](int x, int& p) {
        while (up[x] != x) {
            p ^= side[x];
            if (up[up[x]] != up[x]) {
                p ^= side[up[x]];
                up[x] = up[up[x]];
            }
            x = up[x];
        }
        return x;
    };
    while (true) {
        vector<vector<int>> due(m + 1);
        bool busy = false;
        for (int j = 0; j < q; j++) {
            if (lo[j] < hi[j]) {
                due[(lo[j] + hi[j]) / 2].push_back(j);
                busy = true;
            }
        }
        if (!busy) break;
        for (int i = 0; i <= n; i++) {
            up[i] = i;
            side[i] = odd[i] = 0;
            many[i] = 1;
        }
        for (int day = 1; day <= m; day++) {
            int p = 1;
            int u = root(tunnels[day - 1].first, p), v = root(tunnels[day - 1].second, p);
            if (u == v) {
                if (p == 1) odd[u] = 1;
            } else {
                if (many[u] > many[v]) swap(u, v);
                up[u] = v;
                side[u] = p;
                many[v] += many[u];
                if (odd[u]) odd[v] = 1;
            }
            for (int j : due[day]) {
                p = 0;
                int a = root(miners[j].first, p), b = root(miners[j].second, p);
                bool good = a == b && (p == 1 || odd[a]);  // viz: check
                if (good) hi[j] = day;
                else lo[j] = day + 1;
            }
        }
    }
    for (int& day : lo) {
        if (day > m) day = -1;
    }
    return lo;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> tunnels(m), miners(q);
    for (auto& t : tunnels) cin >> t.first >> t.second;
    for (auto& x : miners) cin >> x.first >> x.second;
    for (int a : lampDays(n, tunnels, miners)) cout << a << '\n';
    return 0;
}
