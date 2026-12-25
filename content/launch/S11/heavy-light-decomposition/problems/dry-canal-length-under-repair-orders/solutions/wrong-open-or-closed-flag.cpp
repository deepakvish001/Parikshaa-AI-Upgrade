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
// parent[i] and length[i] for i = 2..n. Each event is {1, a, b} or {2, t, 0}.
vector<long long> closedLength(int n, const vector<int>& parent, const vector<int>& length, const vector<array<int, 3>>& events) {
    Hld h(n, parent);
    int base = 1;
    while (base <= n) base *= 2;
    vector<long long> full(2 * base, 0), value(2 * base, 0);
    vector<int> cover(2 * base, 0);
    for (int v = 2; v <= n; v++) full[base + h.pos[v]] = length[v];
    for (int i = base - 1; i > 0; i--) full[i] = full[2 * i] + full[2 * i + 1];
    auto settle = [&](int i) {
        if (cover[i] > 0) value[i] = full[i];
        else if (i < base) value[i] = value[2 * i] + value[2 * i + 1];
        else value[i] = 0;
    };
    auto change = [&](int low, int high, int delta) {
        if (low > high) return;
        for (int left = low + base, right = high + base + 1; left < right; left >>= 1, right >>= 1) {
            if (left & 1) {
                cover[left] = delta > 0;
                settle(left++);
            }
            if (right & 1) {
                cover[--right] = delta > 0;
                settle(right);
            }
        }
        for (int i = (low + base) >> 1; i > 0; i >>= 1) settle(i);
        for (int i = (high + base) >> 1; i > 0; i >>= 1) settle(i);
    };
    vector<vector<pair<int, int>>> orders;
    vector<long long> answers;
    for (const auto& event : events) {
        int delta = 1, number;
        if (event[0] == 1) {
            int u = event[1], v = event[2];
            vector<pair<int, int>> blocks;
            while (h.top[u] != h.top[v]) {
                if (h.dep[h.top[u]] < h.dep[h.top[v]]) swap(u, v);
                blocks.push_back({h.pos[h.top[u]], h.pos[u]});
                u = h.par[h.top[u]];
            }
            if (h.dep[u] > h.dep[v]) swap(u, v);
            blocks.push_back({h.pos[u] + 1, h.pos[v]});
            orders.push_back(blocks);
            number = orders.size() - 1;
        } else {
            number = event[1] - 1;
            delta = -1;
        }
        for (auto [low, high] : orders[number]) change(low, high, delta);
        answers.push_back(value[1]);  // viz: event
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), length(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> length[i];
    vector<array<int, 3>> events(q);
    for (auto& event : events) {
        event = {0, 0, 0};
        cin >> event[0] >> event[1];
        if (event[0] == 1) cin >> event[2];
    }
    for (long long answer : closedLength(n, parent, length, events)) cout << answer << '\n';
    return 0;
}
