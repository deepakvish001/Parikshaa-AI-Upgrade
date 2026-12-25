#include <bits/stdc++.h>
using namespace std;

// An event is {type, v, c} (c is 0 for type 2). Return the counts of the type 2 events.
vector<int> localHerbs(int n, const vector<int>& parent, vector<int> herb, const vector<array<int, 3>>& events) {
    vector<vector<int>> kids(n + 1), places(n + 1);
    for (int v = 2; v <= n; v++) kids[parent[v]].push_back(v);
    vector<int> order, stack{1}, up(parent), sz(n + 1, 1), heavy(n + 1, 0), tin(n + 1), depth(n + 1, 0), head(n + 1, 1);
    up[1] = 0;
    while (!stack.empty()) {
        int v = stack.back();
        stack.pop_back();
        order.push_back(v);
        for (int c : kids[v]) stack.push_back(c);
    }
    for (int i = n - 1; i > 0; i--) {
        int v = order[i], p = up[v];
        sz[p] += sz[v];
        if (!heavy[p] || sz[v] > sz[heavy[p]]) heavy[p] = v;
    }
    for (int i = 0; i < n; i++) {
        int v = order[i];
        tin[v] = i + 1;
        if (v > 1) {
            depth[v] = depth[up[v]] + 1;
            head[v] = heavy[up[v]] == v ? head[up[v]] : v;
        }
        places[herb[v]].push_back(i + 1);
    }
    auto lca = [&](int a, int b) {
        while (head[a] != head[b]) {
            if (depth[head[a]] < depth[head[b]]) swap(a, b);
            a = up[head[a]];
        }
        return depth[a] < depth[b] ? a : b;
    };
    vector<int> tree(n + 1, 0), mark(n + 1, 0), answers;
    auto add = [&](int i, int value) {
        for (; i <= n; i += i & -i) tree[i] += value;
    };
    auto total = [&](int i) {
        int result = 0;
        for (; i > 0; i &= i - 1) result += tree[i];
        return result;
    };
    auto place = [&](int kind) {
        const vector<int>& found = places[kind];
        int now = found.empty() ? 0 : tin[lca(order[found.front() - 1], order[found.back() - 1])];
        if (now != mark[kind]) {
            if (mark[kind]) add(mark[kind], -1);
            if (now) add(now, 1);
            mark[kind] = now;  // viz: mark
        }
    };
    for (int kind = 1; kind <= n; kind++)
        if (!places[kind].empty()) place(kind);
    for (const auto& [what, v, c] : events) {
        if (what == 1) {
            int old = herb[v];
            places[old].erase(lower_bound(places[old].begin(), places[old].end(), tin[v]));
            places[c].insert(lower_bound(places[c].begin(), places[c].end(), tin[v]), tin[v]);
            herb[v] = c;
            place(old);
            place(c);
        } else {
            answers.push_back(total(tin[v] + sz[v] - 1) - total(tin[v] - 1));  // viz: ask
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> parent(n + 1, 0), herb(n + 1, 0);
    for (int v = 2; v <= n; v++) cin >> parent[v];
    for (int v = 1; v <= n; v++) cin >> herb[v];
    vector<array<int, 3>> events(q);
    for (auto& e : events) {
        e = {0, 0, 0};
        cin >> e[0] >> e[1];
        if (e[0] == 1) cin >> e[2];
    }
    for (int a : localHerbs(n, parent, herb, events)) cout << a << '\n';
}
