#include <bits/stdc++.h>
using namespace std;

// model[1..n]. Return the number of twins of satellites 1..n.
vector<int> twins(int n, const vector<int>& model, const vector<pair<int, int>>& links) {
    vector<vector<int>> near(n + 2);
    for (auto& [u, v] : links) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> degree(n + 1, 0), layer;
    for (int x = 1; x <= n; x++) {
        degree[x] = near[x].size();
        if (degree[x] <= 1) layer.push_back(x);
    }
    int left = n;
    while (left > 2) {
        left -= layer.size();
        vector<int> inner;
        for (int x : layer)
            for (int y : near[x])
                if (--degree[y] == 1) inner.push_back(y);
        layer = inner;
    }
    int root = layer[0];
    vector<int> color(n + 1, 1);
    color.push_back(0);
    if (layer.size() == 2) {
        int a = layer[0], b = layer[1];
        root = n + 1;
        replace(near[a].begin(), near[a].end(), b, root);
        replace(near[b].begin(), near[b].end(), a, root);
        near[root] = {a, b};
    }
    vector<int> parent(n + 2, 0), order = {root};
    for (size_t h = 0; h < order.size(); h++) {
        int x = order[h];
        for (int y : near[x])
            if (y != parent[x]) {
                parent[y] = x;
                order.push_back(y);
            }
    }
    vector<int> shape(n + 2, 0), group(n + 2, 0);
    map<pair<int, vector<int>>, int> shapes;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int x = order[i];
        vector<int> kids;
        for (int y : near[x])
            if (y != parent[x]) kids.push_back(shape[y]);
        sort(kids.begin(), kids.end());
        shape[x] = shapes.emplace(make_pair(color[x], kids), shapes.size() + 1).first->second;  // viz: shape
    }
    map<pair<int, int>, int> groups;
    for (int x : order)
        group[x] = groups.emplace(make_pair(group[parent[x]], shape[x]), groups.size() + 1).first->second;
    vector<int> amount(groups.size() + 1, 0), answer(n);
    for (int x = 1; x <= n; x++) amount[group[x]]++;
    for (int x = 1; x <= n; x++) answer[x - 1] = amount[group[x]];
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> model(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> model[i];
    vector<pair<int, int>> links(n - 1);
    for (auto& [u, v] : links) cin >> u >> v;
    vector<int> answer = twins(n, model, links);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
