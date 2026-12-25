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
// parent[i] and width[i] for i = 2..n. Each query is {1, i, w, 0, 0} or {2, a, b, c, d}.
vector<int> sharedNarrowest(int n, const vector<int>& parent, const vector<int>& width, const vector<array<int, 5>>& queries) {
    Hld h(n, parent);
    const int FAR = 2000000000;
    int base = 1;
    while (base <= n) base *= 2;
    vector<int> tree(2 * base, FAR);
    for (int v = 2; v <= n; v++) tree[base + h.pos[v]] = width[v];
    for (int i = base - 1; i > 0; i--) tree[i] = min(tree[2 * i], tree[2 * i + 1]);
    auto lowest = [&](int left, int right) {
        int best = FAR;
        for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
            if (left & 1) best = min(best, tree[left++]);
            if (right & 1) best = min(best, tree[--right]);
        }
        return best;
    };
    auto apart = [&](int u, int v) { return h.dep[u] + h.dep[v] - 2 * h.dep[h.meet(u, v)]; };
    auto pathMin = [&](int u, int v) {
        int best = FAR;
        while (h.top[u] != h.top[v]) {
            if (h.dep[h.top[u]] < h.dep[h.top[v]]) swap(u, v);
            best = min(best, lowest(h.pos[h.top[u]], h.pos[u]));
            u = h.par[h.top[u]];
        }
        if (h.dep[u] > h.dep[v]) swap(u, v);
        return min(best, lowest(h.pos[u] + 1, h.pos[v]));
    };
    vector<int> answers;
    for (const auto& query : queries) {
        if (query[0] == 1) {
            int i = base + h.pos[query[1]];
            tree[i] = query[2];
            for (i >>= 1; i > 0; i >>= 1) tree[i] = min(tree[2 * i], tree[2 * i + 1]);
            continue;
        }
        int a = query[1], b = query[2], c = query[3], d = query[4];
        int p = 0, q = 0;
        vector<int> kept;
        for (int x : {a, b})
            for (int y : {c, d}) {
                int z = h.meet(x, y);
                if (apart(a, z) + apart(z, b) == apart(a, b) && apart(c, z) + apart(z, d) == apart(c, d)) kept.push_back(z);
            }
        if (!kept.empty()) {
            p = kept[0];
            for (int x : kept)
                if (h.dep[x] > h.dep[p]) p = x;
            q = p;
            for (int x : kept)
                if (apart(p, x) > apart(p, q)) q = x;
        }
        answers.push_back(p != q ? pathMin(p, q) : -1);  // viz: ask
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), width(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> width[i];
    vector<array<int, 5>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0, 0, 0};
        cin >> query[0];
        for (int j = 1; j <= (query[0] == 1 ? 2 : 4); j++) cin >> query[j];
    }
    for (int answer : sharedNarrowest(n, parent, width, queries)) cout << answer << '\n';
    return 0;
}
