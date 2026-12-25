#include <bits/stdc++.h>
using namespace std;

// Room i has parent[i], year[i] and metal[i - 1]; parent[0] = parent[1] = 0.
vector<int> balancedYears(const vector<int>& parent, const vector<int>& year, const string& metal, const vector<pair<int, int>>& routes) {
    const int M = 65536;
    int n = year.size() - 1, q = routes.size();
    vector<vector<int>> kids(n + 1);
    for (int i = 2; i <= n; i++) kids[parent[i]].push_back(i);
    vector<int> first(n + 1), last(n + 1), tour, order, todo{1};
    while (!todo.empty()) {
        int x = todo.back();
        todo.pop_back();
        if (x < 0) {
            last[-x] = tour.size();
            tour.push_back(-x);
            continue;
        }
        first[x] = tour.size();
        tour.push_back(x);
        order.push_back(x);
        todo.push_back(-x);
        for (int c : kids[x]) todo.push_back(c);
    }
    vector<int> sz(n + 1, 1), heavy(n + 1, 0), head(n + 1, 1), depth(n + 1, 0);
    for (int i = n - 1; i > 0; i--) {
        int x = order[i], p = parent[x];
        sz[p] += sz[x];
        if (!heavy[p] || sz[x] > sz[heavy[p]]) heavy[p] = x;
    }
    for (int i = 1; i < n; i++) {
        int x = order[i], p = parent[x];
        depth[x] = depth[p] + 1;
        head[x] = heavy[p] == x ? head[p] : x;
    }
    struct Ask { int l, r, extra, id; };
    vector<Ask> asks(q);
    int width = 2 * n / ((int)sqrt((double)q) + 1) + 1;
    for (int i = 0; i < q; i++) {
        int u = routes[i].first, v = routes[i].second;
        int a = u, b = v;
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) swap(a, b);
            a = parent[head[a]];
        }
        int top = depth[a] < depth[b] ? a : b;
        if (first[u] > first[v]) swap(u, v);
        if (top == u) asks[i] = {first[u], first[v], 0, i};
        else asks[i] = {last[u], first[v], top, i};
    }
    {
        vector<int> mark(n + 1, -1), lead(n + 1, 0), when(n + 1, -1), ys, res(q);
        for (int i = 0; i < q; i++) {
            int u = routes[i].first, v = routes[i].second;
            for (int x = u; x; x = parent[x]) mark[x] = i;
            ys.clear();
            auto see = [&](int x) {
                int y = year[x];
                if (when[y] != i) {
                    when[y] = i;
                    lead[y] = 0;
                    ys.push_back(y);
                }
                lead[y] += metal[x - 1] == 'G' ? 1 : -1;
            };
            int meet = v;
            while (mark[meet] != i) {
                see(meet);
                meet = parent[meet];
            }
            for (int x = u; x != meet; x = parent[x]) see(x);
            see(meet);
            for (int y : ys) res[i] += lead[y] == 0;
        }
        return res;
    }
    sort(asks.begin(), asks.end(), [&](const Ask& x, const Ask& y) {
        int bx = x.l / width, by = y.l / width;
        if (bx != by) return bx < by;
        return bx % 2 ? x.r > y.r : x.r < y.r;
    });
    vector<int> step(n + 1), state(n + 1, 0), out(q);
    for (int i = 1; i <= n; i++) step[i] = (metal[i - 1] == 'G' ? M : -M) + 1;
    int good = 0;
    auto toggle = [&](int x) {
        int y = year[x], old = state[y], now = old + step[x];
        step[x] = -step[x];
        state[y] = now;
        good += (now > 0 && now < M) - (old > 0 && old < M);
    };
    int left = 0, right = -1;
    for (const Ask& s : asks) {
        while (left > s.l) toggle(tour[--left]);
        while (right < s.r) toggle(tour[++right]);
        while (left < s.l) toggle(tour[left++]);
        while (right > s.r) toggle(tour[right--]);
        if (s.extra) toggle(s.extra);
        out[s.id] = good;  // viz: ask
        if (s.extra) toggle(s.extra);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> year(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> year[i];
    string metal;
    cin >> metal;
    for (int i = 2; i <= n; i++) cin >> parent[i];
    vector<pair<int, int>> routes(q);
    for (auto& [u, v] : routes) cin >> u >> v;
    for (int v : balancedYears(parent, year, metal, routes)) cout << v << '\n';
    return 0;
}
