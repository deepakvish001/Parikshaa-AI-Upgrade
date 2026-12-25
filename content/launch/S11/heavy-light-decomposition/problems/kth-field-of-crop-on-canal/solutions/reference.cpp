#include <bits/stdc++.h>
using namespace std;

struct Hld {
    vector<int> par, sz, heavy, dep, top, pos;
    Hld(int n, const vector<int>& parent) : par(parent), sz(n + 1, 1), heavy(n + 1, 0), dep(n + 1, 0), top(n + 1, 1), pos(n + 1, 1) {
        sz[0] = 0;
        for (int v = n; v > 1; v--) {
            int p = par[v];
            sz[p] += sz[v];
            if (sz[v] > sz[heavy[p]]) heavy[p] = v;
        }
        vector<int> room(n + 1, 0);
        room[1] = 2 + sz[heavy[1]];
        for (int v = 2; v <= n; v++) {
            int p = par[v];
            dep[v] = dep[p] + 1;
            if (heavy[p] == v) {
                pos[v] = pos[p] + 1;
                top[v] = top[p];
            } else {
                pos[v] = room[p];
                room[p] += sz[v];
                top[v] = v;
            }
            room[v] = pos[v] + 1 + sz[heavy[v]];
        }
    }
    int meet(int u, int v) const {
        while (top[u] != top[v]) {
            if (dep[top[u]] < dep[top[v]]) swap(u, v);
            u = par[top[u]];
        }
        return dep[u] < dep[v] ? u : v;
    }
};
// parent[i] for i = 2..n and crop[i] for i = 1..n. Each query is {a, b, c, k}.
vector<int> kthGates(int n, const vector<int>& parent, const vector<int>& crop, const vector<array<int, 4>>& queries) {
    Hld h(n, parent);
    vector<int> gate(n + 1);
    for (int v = 1; v <= n; v++) gate[h.pos[v]] = v;
    vector<vector<int>> spots(n + 1);
    for (int p = 1; p <= n; p++) spots[crop[gate[p]]].push_back(p);
    vector<int> answers;
    for (const auto& [a, b, c, k] : queries) {
        vector<pair<int, int>> rising, falling;
        int u = a, v = b;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] >= h.dep[h.top[v]]) {
                rising.push_back({h.pos[h.top[u]], h.pos[u]});
                u = h.par[h.top[u]];
            } else {
                falling.push_back({h.pos[h.top[v]], h.pos[v]});
                v = h.par[h.top[v]];
            }
        }
        if (h.dep[u] >= h.dep[v]) rising.push_back({h.pos[v], h.pos[u]});
        else falling.push_back({h.pos[u], h.pos[v]});
        reverse(falling.begin(), falling.end());
        const vector<int>& mine = spots[c];
        int answer = -1, left = k;
        auto look = [&](int low, int high, bool up) {
            int lo = lower_bound(mine.begin(), mine.end(), low) - mine.begin();
            int hi = upper_bound(mine.begin(), mine.end(), high) - mine.begin();
            if (left <= hi - lo) {
                answer = up ? gate[mine[hi - left]] : gate[mine[lo + left - 1]];
                return true;
            }
            left -= hi - lo;
            return false;
        };
        bool done = false;
        for (auto [low, high] : rising)
            if (!done) done = look(low, high, true);
        for (auto [low, high] : falling)
            if (!done) done = look(low, high, false);
        answers.push_back(answer);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), crop(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> crop[i];
    vector<array<int, 4>> queries(q);
    for (auto& query : queries)
        for (int& x : query) cin >> x;
    for (int answer : kthGates(n, parent, crop, queries)) cout << answer << '\n';
    return 0;
}
