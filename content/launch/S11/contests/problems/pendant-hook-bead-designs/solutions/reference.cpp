#include <bits/stdc++.h>
using namespace std;

// colour[i] is the colour of bead i + 1. Return {looks, alone}.
pair<int, int> hookDesigns(int n, const vector<int>& colour, const vector<pair<int, int>>& wires) {
    vector<vector<int>> near(n + 1);
    for (auto [u, v] : wires) {
        near[u].push_back(v);
        near[v].push_back(u);
    }
    vector<int> degree(n + 1, 0), layer;
    for (int v = 1; v <= n; v++) {
        degree[v] = near[v].size();
        if (degree[v] <= 1) layer.push_back(v);
    }
    int left = n;
    while (left > 2) {
        left -= layer.size();
        vector<int> inner;
        for (int v : layer)
            for (int w : near[v])
                if (--degree[w] == 1) inner.push_back(w);
        layer = inner;
    }
    int root = layer[0];
    if (layer.size() == 2) {
        int a = layer[0], b = layer[1];
        root = 0;
        for (int& w : near[a])
            if (w == b) w = 0;
        for (int& w : near[b])
            if (w == a) w = 0;
        near[0] = {a, b};
    }
    vector<int> parent(n + 1, -1), order = {root}, part(n + 1, 0), look(n + 1, 0);
    for (size_t i = 0; i < order.size(); i++) {
        int v = order[i];
        for (int w : near[v])
            if (w != parent[v]) {
                parent[w] = v;
                order.push_back(w);
            }
    }
    map<pair<int, vector<int>>, int> codes;
    vector<vector<int>> below(n + 1);
    for (int i = order.size() - 1; i >= 0; i--) {
        int v = order[i];
        sort(below[v].begin(), below[v].end());
        pair<int, vector<int>> key(v ? colour[v - 1] : 0, below[v]);
        part[v] = codes.emplace(key, (int)codes.size()).first->second;
        if (v != root) below[parent[v]].push_back(part[v]);
    }
    map<pair<int, int>, int> places;
    for (size_t i = 1; i < order.size(); i++) {
        int v = order[i];
        pair<int, int> key(look[parent[v]], part[v]);
        look[v] = places.emplace(key, (int)places.size() + 1).first->second;  // viz: look
    }
    vector<int> times(places.size() + 1, 0);
    for (int v = 1; v <= n; v++) times[look[v]]++;
    int looks = 0, alone = 0;
    for (int x : times) {
        if (x > 0) looks++;
        if (x == 1) alone++;
    }
    return {looks, alone};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> colour(n);
    for (int& c : colour) cin >> c;
    vector<pair<int, int>> wires(n - 1);
    for (auto& [u, v] : wires) cin >> u >> v;
    auto [looks, alone] = hookDesigns(n, colour, wires);
    cout << looks << ' ' << alone << '\n';
    return 0;
}
