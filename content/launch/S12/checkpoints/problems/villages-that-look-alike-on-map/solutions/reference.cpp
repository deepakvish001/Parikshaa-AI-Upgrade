#include <bits/stdc++.h>
using namespace std;

// roads[i] joins roads[i].first and roads[i].second. Return {number of kinds, size of the largest kind}.
pair<int, int> kindsOfVillages(int n, const vector<pair<int, int>>& roads) {
    vector<vector<int>> near(n + 2);
    for (auto& r : roads) {
        near[r.first].push_back(r.second);
        near[r.second].push_back(r.first);
    }
    vector<int> degree(n + 2, 0), layer;
    for (int a = 1; a <= n; a++) {
        degree[a] = near[a].size();
        if (degree[a] <= 1) layer.push_back(a);
    }
    int left = n;
    while (left > 2) {
        left -= layer.size();
        vector<int> after;
        for (int a : layer)
            for (int b : near[a])
                if (--degree[b] == 1) after.push_back(b);
        layer = after;
    }
    int root = layer[0];
    if (layer.size() == 2) {
        int a = layer[0], b = layer[1];
        root = n + 1;
        *std::find(near[a].begin(), near[a].end(), b) = root;
        *std::find(near[b].begin(), near[b].end(), a) = root;
        near[root] = {a, b};
    }
    vector<int> parent(n + 2, 0), order = {root};
    for (size_t i = 0; i < order.size(); i++) {
        int a = order[i];
        for (int b : near[a])
            if (b != parent[a]) {
                parent[b] = a;
                order.push_back(b);
            }
    }
    map<vector<int>, int> shapes;
    vector<int> code(n + 2, 0);
    vector<vector<int>> kids(n + 2);
    for (int i = order.size() - 1; i >= 0; i--) {
        int a = order[i];
        sort(kids[a].begin(), kids[a].end());
        code[a] = shapes.emplace(kids[a], shapes.size()).first->second;  // viz: shape
        kids[parent[a]].push_back(code[a]);
    }
    map<pair<int, int>, int> kinds;
    vector<int> kind(n + 2, 0), many(n + 3, 0);
    for (size_t i = 1; i < order.size(); i++) {
        int a = order[i];
        kind[a] = kinds.emplace(make_pair(kind[parent[a]], code[a]), kinds.size() + 1).first->second;
        if (a <= n) many[kind[a]]++;
    }
    if (root <= n) many[0] = 1;
    int total = 0, largest = 0;
    for (int c : many)
        if (c) total++, largest = max(largest, c);
    return {total, largest};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<pair<int, int>> roads(n - 1);
    for (auto& r : roads) cin >> r.first >> r.second;
    auto [total, largest] = kindsOfVillages(n, roads);
    cout << total << ' ' << largest << '\n';
    return 0;
}
