#include <bits/stdc++.h>
using namespace std;

struct Tunnel {
    int u, v, length;
};
struct Moving {
    int u, v, from, to;
};
struct Ask {
    int t, a, b;
};

int find_top(vector<int>& group, int x) {
    while (group[x] != x) {
        group[x] = group[group[x]];
        x = group[x];
    }
    return x;
}

// A stretch [l, r) of events, a forest of lasting tunnels on `size` places, the tunnels that change inside
// and the questions inside.
void solve(int l, int r, int size, vector<Tunnel> lasting, const vector<Moving>& moving, vector<Ask> asks,
           vector<int>& answers) {
    if (asks.empty()) return;
    vector<Moving> rest;
    for (auto& m : moving) {
        if (m.from <= l && m.to >= r) lasting.push_back({m.u, m.v, 1});
        else rest.push_back(m);
    }
    int edges = (int)lasting.size();
    // 1. a spanning forest of the lasting tunnels
    vector<int> start(size + 2, 0), near(2 * edges);
    for (auto& e : lasting) start[e.u + 2]++, start[e.v + 2]++;
    for (int x = 2; x <= size + 1; x++) start[x] += start[x - 1];
    for (int i = 0; i < edges; i++) {
        near[start[lasting[i].u + 1]++] = i;
        near[start[lasting[i].v + 1]++] = i;
    }
    vector<int> up(size, -1), upLength(size, 0), depth(size, -1), order;
    vector<char> inForest(edges, 0), keep(size, 0);
    order.reserve(size);
    for (int root = 0; root < size; root++) {
        if (depth[root] >= 0) continue;
        depth[root] = 0;
        size_t head = order.size();
        order.push_back(root);
        while (head < order.size()) {
            int u = order[head++];
            for (int k = start[u]; k < start[u + 1]; k++) {
                int i = near[k], v = lasting[i].u ^ lasting[i].v ^ u;
                if (depth[v] >= 0) continue;
                depth[v] = depth[u] + 1;
                up[v] = u;
                upLength[v] = lasting[i].length;
                inForest[i] = 1;
                order.push_back(v);
            }
        }
    }
    // 2. every other tunnel closes a ring: glue the ring into its highest place
    vector<int> group(size);
    iota(group.begin(), group.end(), 0);
    for (int i = 0; i < edges; i++) {
        if (inForest[i] || up[lasting[i].u] == lasting[i].v || up[lasting[i].v] == lasting[i].u) continue;
        int u = find_top(group, lasting[i].u), v = find_top(group, lasting[i].v);
        while (u != v) {
            if (depth[u] < depth[v]) swap(u, v);
            group[u] = find_top(group, up[u]);
            u = group[u];
        }
    }
    // 3. keep the named places and the forks between them, and turn chains into one long tunnel
    for (auto& m : rest) {
        m.u = find_top(group, m.u);
        m.v = find_top(group, m.v);
        keep[m.u] = keep[m.v] = 1;
    }
    for (auto& a : asks) {
        a.a = find_top(group, a.a);
        a.b = find_top(group, a.b);
        keep[a.a] = keep[a.b] = 1;
    }
    vector<int> hang(size, -1), hangLength(size, 0);
    vector<Tunnel> thin;
    for (int k = size - 1; k >= 0; k--) {
        int x = order[k];
        if (group[x] != x || up[x] < 0) continue;
        if (!keep[x] && hang[x] < 0) continue;
        int y = keep[x] ? x : hang[x];
        int length = upLength[x] + (keep[x] ? 0 : hangLength[x]);
        int p = find_top(group, up[x]);
        if (!keep[p]) {
            if (hang[p] < 0) {
                hang[p] = y;
                hangLength[p] = length;
                continue;
            }
            keep[p] = 1;
            thin.push_back({p, hang[p], hangLength[p]});
        }
        thin.push_back({p, y, length});
    }
    if (r - l == 1) {
        int answer = 0;
        for (auto& e : thin) answer += e.length;
        if (thin.empty() && asks[0].a != asks[0].b) answer = -1;
        answers.push_back(answer);  // viz: ask
        return;
    }
    vector<int> name(size, 0);
    int many = 0, mid = (l + r) / 2;
    for (int x = 0; x < size; x++)
        if (keep[x]) name[x] = many++;
    for (auto& e : thin) e.u = name[e.u], e.v = name[e.v];
    vector<Moving> early, late;
    for (auto& m : rest) {
        Moving now{name[m.u], name[m.v], m.from, m.to};
        if (m.from < mid) early.push_back(now);
        if (m.to > mid) late.push_back(now);
    }
    vector<Ask> first, second;
    for (auto& a : asks) (a.t < mid ? first : second).push_back({a.t, name[a.a], name[a.b]});
    solve(l, mid, many, thin, early, first, answers);
    solve(mid, r, many, thin, late, second, answers);
}

// tunnels[i] = {a, b}. events[t] = {1, a, b}, {2, i} or {3, a, b}. Return the answers in order.
vector<int> weakTunnels(int n, const vector<pair<int, int>>& tunnels, const vector<vector<int>>& events) {
    int q = (int)events.size();
    vector<Moving> life;
    vector<Ask> asks;
    for (auto& [a, b] : tunnels) life.push_back({a, b, 0, q});
    for (int t = 0; t < q; t++) {
        const vector<int>& e = events[t];
        if (e[0] == 1) life.push_back({e[1], e[2], t, q});
        else if (e[0] == 2) life[e[1] - 1].to = t;
        else asks.push_back({t, e[1], e[2]});
    }
    vector<int> answers;
    solve(0, q, n + 1, {}, life, asks, answers);
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> tunnels(m);
    for (auto& [a, b] : tunnels) cin >> a >> b;
    vector<vector<int>> events(q);
    for (auto& e : events) {
        int kind;
        cin >> kind;
        e.assign(kind == 2 ? 2 : 3, kind);
        for (size_t k = 1; k < e.size(); k++) cin >> e[k];
    }
    for (int x : weakTunnels(n, tunnels, events)) cout << x << '\n';
    return 0;
}
