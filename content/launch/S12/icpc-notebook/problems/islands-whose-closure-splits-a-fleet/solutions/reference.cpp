#include <bits/stdc++.h>
using namespace std;

static vector<vector<int>> blockCut(int n, const vector<pair<int, int>>& channels) {
    vector<vector<int>> near(n + 1), tree(n + 1);
    for (auto& c : channels) { near[c.first].push_back(c.second); near[c.second].push_back(c.first); }
    vector<int> low(n + 1), seen(n + 1), at(n + 1), stack = {1}, work = {1}, parent(n + 1);
    int clock = 1;
    seen[1] = low[1] = 1;
    while (!work.empty()) {
        int x = work.back();
        if (at[x] < (int)near[x].size()) {
            int y = near[x][at[x]++];
            if (!seen[y]) {
                seen[y] = low[y] = ++clock;
                parent[y] = x;
                stack.push_back(y);
                work.push_back(y);
            } else {
                low[x] = min(low[x], seen[y]);
            }
            continue;
        }
        work.pop_back();
        int p = parent[x];
        if (!p) continue;
        low[p] = min(low[p], low[x]);
        if (low[x] >= seen[p]) {
            int block = tree.size();
            tree.push_back({p});
            tree[p].push_back(block);
            int y;
            do {
                y = stack.back();
                stack.pop_back();
                tree[y].push_back(block);
                tree[block].push_back(y);
            } while (y != x);
        }
    }
    return tree;
}

// channels holds (u, v), fleets holds lists of islands. Return one count per fleet.
vector<int> splitters(int n, const vector<pair<int, int>>& channels, const vector<vector<int>>& fleets) {
    vector<vector<int>> tree = blockCut(n, channels);
    int all = tree.size();
    vector<int> mark(all), parent(all), depth(all), above(all), tin(all), size(all, 1), heavy(all), head(all), order;
    for (int x = 1; x <= n; x++) mark[x] = tree[x].size() > 1;
    above[1] = mark[1];
    vector<int> stack = {1};
    while (!stack.empty()) {
        int x = stack.back();
        stack.pop_back();
        tin[x] = order.size();
        order.push_back(x);
        for (int y : tree[x])
            if (y != parent[x]) {
                parent[y] = x;
                depth[y] = depth[x] + 1;
                above[y] = above[x] + mark[y];
                stack.push_back(y);
            }
    }
    for (int k = (int)order.size() - 1; k > 0; k--) {
        int x = order[k], p = parent[x];
        size[p] += size[x];
        if (!heavy[p] || size[x] > size[heavy[p]]) heavy[p] = x;
    }
    for (int x : order)
        if (!head[x])
            for (int y = x; y; y = heavy[y]) head[y] = x;
    auto meet = [&](int u, int v) {
        while (head[u] != head[v]) {
            if (depth[head[u]] < depth[head[v]]) swap(u, v);
            u = parent[head[u]];
        }
        return depth[u] < depth[v] ? u : v;
    };
    vector<int> answers;
    for (const vector<int>& fleet : fleets) {
        int k = fleet.size();
        if (k < 2) { answers.push_back(0); continue; }
        vector<int> ships = fleet;
        sort(ships.begin(), ships.end(), [&](int a, int b) { return tin[a] < tin[b]; });
        long long walk = 0;
        for (int i = 0; i < k; i++) {
            int u = ships[(i + k - 1) % k], v = ships[i];
            walk += above[u] + above[v] - 2 * above[meet(u, v)];
        }
        int top = meet(ships[0], ships[k - 1]);
        int total = walk / 2 + mark[top];
        for (int i = 0; i < k; i++) {
            int x = ships[i];
            if (!mark[x]) continue;
            if (x == top) {
                if (meet(ships[1], ships[k - 1]) != x) total--;
            } else if (i == k - 1 || tin[ships[i + 1]] >= tin[x] + size[x]) {
                total--;  // viz: end
            }
        }
        answers.push_back(total);  // viz: fleet
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<pair<int, int>> channels(m);
    for (auto& c : channels) cin >> c.first >> c.second;
    vector<vector<int>> fleets(q);
    for (auto& fleet : fleets) {
        int k;
        cin >> k;
        fleet.resize(k);
        for (int& x : fleet) cin >> x;
    }
    for (int value : splitters(n, channels, fleets)) cout << value << '\n';
    return 0;
}
