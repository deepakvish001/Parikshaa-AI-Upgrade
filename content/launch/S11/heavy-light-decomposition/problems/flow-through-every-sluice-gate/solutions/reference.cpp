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

struct Gate {
    long long add = 0, low = -1000000000000000000LL, high = 1000000000000000000LL;
    long long pass(long long x) const { return min(high, max(low, x + add)); }
};

Gate join(const Gate& first, const Gate& then) {
    return {first.add + then.add, then.pass(first.low), then.pass(first.high)};
}
// gates[i] = {add, low, high} for i = 1..n. Each query is {1, u, add, low, high} or {2, u, v, x, 0}.
vector<long long> throughGates(int n, const vector<int>& parent, const vector<array<int, 3>>& gates, const vector<array<int, 5>>& queries) {
    Hld h(n, parent);
    int base = 1;
    while (base <= n) base *= 2;
    vector<Gate> ahead(2 * base), back(2 * base);
    for (int v = 1; v <= n; v++) ahead[base + h.pos[v]] = back[base + h.pos[v]] = {gates[v][0], gates[v][1], gates[v][2]};
    for (int i = base - 1; i > 0; i--) {
        ahead[i] = join(ahead[2 * i], ahead[2 * i + 1]);
        back[i] = join(back[2 * i + 1], back[2 * i]);
    }
    auto cover = [&](int left, int right) {
        vector<int> early, late;
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if (left & 1) early.push_back(left++);
            if (right & 1) late.push_back(--right);
        }
        early.insert(early.end(), late.rbegin(), late.rend());
        return early;
    };
    vector<long long> answers;
    for (const auto& query : queries) {
        int u = query[1];
        if (query[0] == 1) {
            int i = base + h.pos[u];
            ahead[i] = back[i] = {query[2], query[3], query[4]};
            for (i >>= 1; i > 0; i >>= 1) {
                ahead[i] = join(ahead[2 * i], ahead[2 * i + 1]);
                back[i] = join(back[2 * i + 1], back[2 * i]);
            }
            continue;
        }
        int v = query[2];
        long long x = query[3];
        vector<pair<int, int>> rising, falling;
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
        for (auto [low, high] : rising) {
            vector<int> nodes = cover(low, high);
            for (int i = (int)nodes.size() - 1; i >= 0; i--) x = back[nodes[i]].pass(x);
        }
        for (auto [low, high] : falling)
            for (int i : cover(low, high)) x = ahead[i].pass(x);
        answers.push_back(x);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<array<int, 3>> gates(n + 1);
    for (int i = 1; i <= n; i++) cin >> gates[i][0] >> gates[i][1] >> gates[i][2];
    vector<array<int, 5>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0, 0, 0};
        cin >> query[0];
        for (int j = 1; j <= (query[0] == 1 ? 4 : 3); j++) cin >> query[j];
    }
    for (long long answer : throughGates(n, parent, gates, queries)) cout << answer << '\n';
    return 0;
}
