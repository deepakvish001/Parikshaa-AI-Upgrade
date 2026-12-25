#include <bits/stdc++.h>
using namespace std;

// track i joins x[i] and y[i]
long long flexiblePairs(int n, int m, const vector<int>& x, const vector<int>& y) {
    vector<vector<pair<int, int>>> roads(n + 1);
    for (int i = 0; i < m; i++) {
        roads[x[i]].push_back({y[i], i});
        roads[y[i]].push_back({x[i], i});
    }
    vector<int> seen(n + 1, 0), low(n + 1, 0), depth(n + 1, 0), parent(n + 1, 0), came(n + 1, -1), top(n + 1, 0);
    vector<int> at(n + 1, 0), order, stack;
    vector<char> turns(n + 1, 0), odd(n + 1, 0);
    for (int root = 1; root <= n; root++) {
        if (seen[root]) continue;
        order.push_back(root);
        seen[root] = low[root] = order.size();
        top[root] = root;
        stack.push_back(root);
        while (!stack.empty()) {
            int v = stack.back();
            if (at[v] == (int)roads[v].size()) {
                stack.pop_back();
                low[parent[v]] = min(low[parent[v]], low[v]);
                continue;
            }
            auto [w, i] = roads[v][at[v]++];
            if (w == parent[v]) continue;
            if (seen[w] == 0) {
                order.push_back(w);
                seen[w] = low[w] = order.size();
                parent[w] = v;
                came[w] = i;
                top[w] = root;
                depth[w] = depth[v] + 1;
                stack.push_back(w);
            } else {
                low[v] = min(low[v], seen[w]);
                if ((depth[v] - depth[w]) % 2 == 0) turns[v] = 1;
            }
        }
    }
    vector<int> part(n + 1, 0), group(n + 1, 0);
    vector<long long> allSize(n + 1, 0), evenSize(n + 1, 0);
    for (int v : order) {
        part[v] = low[v] == seen[v] ? v : part[parent[v]];
        if (turns[v]) odd[part[v]] = 1;
    }
    for (int v : order) {
        allSize[top[v]]++;
        if (odd[part[v]]) continue;
        int p = parent[v];
        group[v] = p != 0 && !odd[part[p]] ? group[p] : v;
        evenSize[group[v]]++;  // viz: oasis
    }
    long long answer = 0;
    for (int v = 1; v <= n; v++) answer += allSize[v] * (allSize[v] - 1) / 2 - evenSize[v] * (evenSize[v] - 1) / 2;
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> x(m), y(m);
    for (int i = 0; i < m; i++) cin >> x[i] >> y[i];
    cout << flexiblePairs(n, m, x, y) << '\n';
    return 0;
}
