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

struct Flow {
    long long plus = 0, roof = 1000000000000000000LL;
};

Flow stack2(const Flow& upper, const Flow& lower) {
    return {upper.plus + lower.plus, min(upper.roof, lower.roof + upper.plus)};
}
// parent[v] for v = 2..n, spring and cap for v = 1..n. Each query is {1, v, x}, {2, v, x} or {3, v, 0}.
vector<long long> sluiceOutflow(int n, const vector<int>& parent, vector<long long> spring, vector<long long> cap, const vector<array<long long, 3>>& queries) {
    Hld h(n, parent);
    int base = 1;
    while (base <= n) base *= 2;
    vector<Flow> tree(2 * base);
    vector<long long> light(n + 1, 0), arriving(n + 1, 0), value(n + 1, 0);
    vector<int> bottom(n + 1, 0);
    for (int v = 1; v <= n; v++) bottom[h.top[v]] = v;
    for (int v = n; v > 0; v--) {
        long long out = min(cap[v], spring[v] + arriving[v]);
        arriving[h.par[v]] += out;
        if (h.top[v] == v) {
            value[v] = out;
            light[h.par[v]] += out;
        }
    }
    for (int v = 1; v <= n; v++) tree[base + h.pos[v]] = {spring[v] + light[v], cap[v]};
    for (int i = base - 1; i > 0; i--) tree[i] = stack2(tree[2 * i], tree[2 * i + 1]);
    auto outflow = [&](int v) {
        vector<int> early, late;
        for (int left = h.pos[v] + base, right = h.pos[bottom[h.top[v]]] + base + 1; left < right; left >>= 1, right >>= 1) {
            if (left & 1) early.push_back(left++);
            if (right & 1) late.push_back(--right);
        }
        long long y = 0;
        for (int i : late) y = (int)min(tree[i].roof, y + tree[i].plus);
        for (int j = (int)early.size() - 1; j >= 0; j--) y = (int)min(tree[early[j]].roof, y + tree[early[j]].plus);
        return y;
    };
    vector<long long> answers;
    for (const auto& query : queries) {
        int v = query[1];
        if (query[0] == 3) {
            answers.push_back(outflow(v));  // viz: ask
            continue;
        }
        if (query[0] == 1) spring[v] = query[2];
        else cap[v] = query[2];
        while (v > 0) {
            int i = base + h.pos[v];
            tree[i] = {spring[v] + light[v], cap[v]};
            for (i >>= 1; i > 0; i >>= 1) tree[i] = stack2(tree[2 * i], tree[2 * i + 1]);
            int head = h.top[v];
            long long now = outflow(head), change = now - value[head];
            value[head] = now;
            v = h.par[head];
            if (change == 0) break;
            light[v] += change;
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
    vector<long long> spring(n + 1, 0), cap(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> spring[i];
    for (int i = 1; i <= n; i++) cin >> cap[i];
    vector<array<long long, 3>> queries(q);
    for (auto& query : queries) {
        query = {0, 0, 0};
        cin >> query[0] >> query[1];
        if (query[0] < 3) cin >> query[2];
    }
    for (long long answer : sluiceOutflow(n, parent, spring, cap, queries)) cout << answer << '\n';
    return 0;
}
