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
// parent[i] for i = 2..n, water[i] for i = 1..n. Each query is {1, w, x} or {2, u, v}.
vector<long long> waterNearRoute(int n, const vector<int>& parent, const vector<int>& water, const vector<array<int, 3>>& queries) {
    Hld h(n, parent);
    vector<long long> fen(n + 1, 0), value(n + 1, 0);
    auto put = [&](int i, long long d) {
        for (; i <= n; i += i & -i) fen[i] += d;
    };
    auto total = [&](int i) {
        long long s = 0;
        for (; i > 0; i &= i - 1) s += fen[i];
        return s;
    };
    auto change = [&](int w, long long x) {
        long long d = x - value[w];
        value[w] = x;
        put(h.pos[w], d);
        if (w > 1 && h.top[w] == w) put(h.pos[h.par[w]], d);
    };
    for (int v = 1; v <= n; v++) change(v, water[v]);
    vector<long long> answers;
    for (const auto& query : queries) {
        int u = query[1], v = query[2];
        if (query[0] == 1) {
            change(u, v);
            continue;
        }
        long long answer = 0;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] < h.dep[h.top[v]]) swap(u, v);
            int head = h.top[u];
            answer += total(h.pos[u]) - total(h.pos[head] - 1);
            answer += value[h.heavy[u]];
            answer -= value[head];
            u = h.par[head];
        }
        if (h.dep[u] > h.dep[v]) swap(u, v);
        answer += total(h.pos[v]) - total(h.pos[u] - 1);
        answer += value[h.heavy[v]];
        answer += value[h.par[u]];
        answers.push_back(answer);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), water(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> water[i];
    vector<array<int, 3>> queries(q);
    for (auto& query : queries) cin >> query[0] >> query[1] >> query[2];
    for (long long answer : waterNearRoute(n, parent, water, queries)) cout << answer << '\n';
    return 0;
}
