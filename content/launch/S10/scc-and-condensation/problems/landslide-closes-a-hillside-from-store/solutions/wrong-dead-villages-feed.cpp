#include <bits/stdc++.h>
using namespace std;

// edges holds {u, v}: a one-way track u to v. Return n numbers for villages 1..n.
vector<int> cutOff(int n, const vector<pair<int, int>>& edges) {
    vector<vector<int>> out(n + 1);
    for (auto [u, v] : edges) out[u].push_back(v);
    vector<int> index(n + 1, 0), low(n + 1, 0), comp(n + 1, -1), pos(n + 1, 0), stack, todo{1}, size;
    int timer = 0;
    while (!todo.empty()) {
        int u = todo.back();
        if (!index[u]) {
            index[u] = low[u] = ++timer;
            stack.push_back(u);
        }
        if (pos[u] < (int)out[u].size()) {
            int v = out[u][pos[u]++];
            if (!index[v]) todo.push_back(v);
            else if (comp[v] < 0) low[u] = min(low[u], index[v]);
            continue;
        }
        todo.pop_back();
        if (low[u] == index[u]) {
            int count = 0, x;
            do {
                x = stack.back();
                stack.pop_back();
                comp[x] = size.size();
                count++;
            } while (x != u);
            size.push_back(count);
        }
        if (!todo.empty()) low[todo.back()] = min(low[todo.back()], low[u]);
    }

    int total = size.size();
    vector<vector<int>> into(total);
    for (auto [u, v] : edges)
        if (comp[v] >= 0 && comp[u] != comp[v]) into[comp[v]].push_back(comp[u] >= 0 ? comp[u] : total - 1);
    vector<int> par(total), jump(total), depth(total, 0), value(total);
    auto meet = [&](int x, int y) {
        if (depth[x] < depth[y]) swap(x, y);
        while (depth[x] > depth[y]) x = depth[jump[x]] >= depth[y] ? jump[x] : par[x];
        while (x != y) {
            if (jump[x] != jump[y]) x = jump[x], y = jump[y];
            else x = par[x], y = par[y];
        }
        return x;
    };
    int root = total - 1;
    par[root] = jump[root] = root;
    value[root] = size[root];
    for (int c = root - 1; c >= 0; c--) {
        int p = into[c][0];
        for (int q : into[c]) p = meet(p, q);  // viz: meet
        par[c] = p;
        depth[c] = depth[p] + 1;
        int a = jump[p];
        jump[c] = depth[p] - depth[a] == depth[a] - depth[jump[a]] ? jump[a] : p;
        value[c] = value[p] + size[c];  // viz: place
    }
    vector<int> answer(n, 0);
    for (int x = 1; x <= n; x++)
        if (comp[x] >= 0) answer[x - 1] = value[comp[x]];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> edges(m);
    for (auto& [u, v] : edges) cin >> u >> v;
    vector<int> answer = cutOff(n, edges);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
