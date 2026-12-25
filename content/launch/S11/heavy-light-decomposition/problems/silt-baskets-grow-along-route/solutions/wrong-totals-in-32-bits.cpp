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
// parent[i] for i = 2..n. Each query is {1, u, v, s}, {2, u, v, 0} or {3, u, 0, 0}.
vector<long long> siltBaskets(int n, const vector<int>& parent, const vector<array<int, 4>>& queries) {
    Hld h(n, parent);
    vector<long long> deep(n + 1, 0), b1(n + 1, 0), b2(n + 1, 0), b3(n + 1, 0), b4(n + 1, 0);
    for (int v = 1; v <= n; v++) deep[h.pos[v]] = h.dep[v];
    for (int p = 1; p <= n; p++) deep[p] += deep[p - 1];
    auto put = [&](int i, long long c, long long first, long long k, long long second) {
        for (; i <= n; i += i & -i) {
            b1[i] += c;
            b2[i] += first;
            b3[i] += k;
            b4[i] += second;
        }
    };
    auto add = [&](int low, int high, long long c, long long k) {
        put(low, c, c * low, k, k * deep[low - 1]);
        put(high + 1, -c, -c * (high + 1), -k, -k * deep[high]);
    };
    auto total = [&](int p) {
        long long a = 0, b = 0, c = 0, d = 0;
        for (int i = p; i > 0; i &= i - 1) {
            a += b1[i];
            b += b2[i];
            c += b3[i];
            d += b4[i];
        }
        return (long long)(int)(a * (p + 1) - b + c * deep[p] - d);
    };
    vector<long long> answers;
    for (const auto& [kind, u, v, s] : queries) {
        if (kind == 3) {
            answers.push_back(total(h.pos[u] + h.sz[u] - 1) - total(h.pos[u] - 1));  // viz: sub
            continue;
        }
        int x = u, y = v, meeting;
        vector<pair<int, int>> rising, falling;
        while (h.top[x] != h.top[y]) {
            if (h.dep[h.top[x]] >= h.dep[h.top[y]]) {
                rising.push_back({h.pos[h.top[x]], h.pos[x]});
                x = h.par[h.top[x]];
            } else {
                falling.push_back({h.pos[h.top[y]], h.pos[y]});
                y = h.par[h.top[y]];
            }
        }
        if (h.dep[x] >= h.dep[y]) {
            rising.push_back({h.pos[y], h.pos[x]});
            meeting = y;
        } else {
            falling.push_back({h.pos[x] + 1, h.pos[y]});
            rising.push_back({h.pos[x], h.pos[x]});
            meeting = x;
        }
        if (kind == 1) {
            for (auto [low, high] : rising) add(low, high, s + h.dep[u], -1);
            for (auto [low, high] : falling) add(low, high, s + h.dep[u] - 2 * h.dep[meeting], 1);
        } else {
            long long answer = 0;
            for (auto [low, high] : rising) answer += total(high) - total(low - 1);
            for (auto [low, high] : falling) answer += total(high) - total(low - 1);
            answers.push_back(answer);  // viz: ask
        }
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
    vector<array<int, 4>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0, 0};
        cin >> query[0] >> query[1];
        if (query[0] < 3) cin >> query[2];
        if (query[0] == 1) cin >> query[3];
    }
    for (long long answer : siltBaskets(n, parent, queries)) cout << answer << '\n';
    return 0;
}
