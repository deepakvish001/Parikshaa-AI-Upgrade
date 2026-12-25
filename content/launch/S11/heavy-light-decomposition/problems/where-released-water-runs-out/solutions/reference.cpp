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
// parent[i] for i = 2..n, need[i] for i = 1..n. Each query is {1, u, v, w} or {2, u, x, 0}.
vector<int> waterRunsOut(int n, const vector<int>& parent, const vector<int>& need, const vector<array<long long, 4>>& queries) {
    Hld h(n, parent);
    vector<int> node(n + 1);
    for (int v = 1; v <= n; v++) node[h.pos[v]] = v;
    vector<long long> one(n + 2, 0), two(n + 2, 0);
    auto put = [&](vector<long long>& tree, int i, long long value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    auto add = [&](int low, int high, long long x) {
        put(one, low, x);
        put(one, high + 1, -x);
        put(two, low, x * (low - 1));
        put(two, high + 1, -x * high);
    };
    auto total = [&](int p) {
        long long a = 0, b = 0;
        for (int i = p; i > 0; i &= i - 1) {
            a += one[i];
            b += two[i];
        }
        return a * p - b;
    };
    int highest = 1;
    while (highest * 2 <= n) highest *= 2;
    auto fits = [&](long long limit) {
        int p = 0;
        long long a = 0, b = 0;
        for (int step = highest; step > 0; step >>= 1) {
            int nxt = p + step;
            if (nxt <= n && (a + one[nxt]) * nxt - (b + two[nxt]) <= limit) {
                p = nxt;
                a += one[nxt];
                b += two[nxt];
            }
        }
        return p;
    };
    for (int v = 1; v <= n; v++) add(h.pos[v], h.pos[v], need[v]);
    vector<int> answers;
    for (const auto& query : queries) {
        int u = query[1];
        if (query[0] == 2) {
            add(h.pos[u], h.pos[u] + h.sz[u] - 1, query[2]);
            continue;
        }
        int v = query[2];
        long long w = query[3];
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
        int answer = 0;
        for (auto [low, high] : rising) {
            long long upto = total(high), used = upto - total(low - 1);
            if (used > w) {
                answer = node[fits(upto - w - 1) + 1];
                break;
            }
            w -= used;
        }
        for (int i = (int)falling.size() - 1; i >= 0 && answer == 0; i--) {
            auto [low, high] = falling[i];
            long long before = total(low - 1), used = total(high) - before;
            if (used > w) answer = node[fits(before + w) + 1];
            w -= used;
        }
        answers.push_back(answer);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), need(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 1; i <= n; i++) cin >> need[i];
    vector<array<long long, 4>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0, 0};
        cin >> query[0] >> query[1] >> query[2];
        if (query[0] == 1) cin >> query[3];
    }
    for (int answer : waterRunsOut(n, parent, need, queries)) cout << answer << '\n';
    return 0;
}
