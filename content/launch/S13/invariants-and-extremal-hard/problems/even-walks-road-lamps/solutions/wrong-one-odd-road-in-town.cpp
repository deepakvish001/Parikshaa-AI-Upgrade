#include <bits/stdc++.h>
using namespace std;

// Roads are pairs of clubs 1..n. Return the smallest lamp string.
string smallestLamps(int n, const vector<pair<int, int>>& roads, const string& s) {
    int m = roads.size();
    vector<int> link(n + 1);
    iota(link.begin(), link.end(), 0);
    auto top = [&](int v) {
        while (link[v] != v) v = link[v] = link[link[v]];
        return v;
    };
    vector<vector<pair<int, int>>> near(n + 1);
    vector<char> inForest(m, 0);
    for (int i = m - 1; i >= 0; i--) {
        auto [u, v] = roads[i];
        int a = top(u), b = top(v);
        if (a != b) {  // viz: road
            link[a] = b;
            inForest[i] = 1;
            near[u].push_back({v, i});
            near[v].push_back({u, i});
        }
    }
    vector<int> part(n + 1, 0), side(n + 1, 0), above(n + 1, 0), road(n + 1, -1), order;
    for (int root = 1; root <= n; root++) {
        if (part[root]) continue;
        part[root] = root;
        size_t head = order.size();
        order.push_back(root);
        for (; head < order.size(); head++) {
            int v = order[head];
            for (auto [w, i] : near[v]) {
                if (part[w]) continue;
                part[w] = root;
                side[w] = 1 - side[v];
                above[w] = v;
                road[w] = i;
                order.push_back(w);
            }
        }
    }
    vector<int> extra(n + 1, -1);
    vector<char> oddClub(n + 1, 0), oddPart(n + 1, 0);
    for (int i = 0; i < m; i++) {
        auto [u, v] = roads[i];
        if (!inForest[i] && side[u] == side[v]) extra[part[u]] = i;
        if (s[i] == '1') {
            oddClub[u] ^= 1;
            oddClub[v] ^= 1;
            oddPart[part[u]] ^= 1;
        }
    }
    string lamps(m, '0');
    auto settle = [&]() {
        vector<char> left = oddClub;
        for (int j = n - 1; j >= 0; j--) {
            int v = order[j];
            if (road[v] < 0) continue;
            lamps[road[v]] = '0' + left[v];
            left[above[v]] ^= left[v];
        }
    };
    settle();
    for (int i = 0; i < m; i++) if (lamps[i] == '1') oddPart[part[roads[i].first]] ^= 1;
    int all = 0, last = 0;
    for (int root = 1; root <= n; root++) {
        all ^= oddPart[root];
        if (extra[root] > extra[last]) last = root;
        oddPart[root] = 0;
    }
    oddPart[last] = all && extra[last] >= 0;
    for (int root = 1; root <= n; root++) {
        if (!oddPart[root]) continue;
        int i = extra[root];
        lamps[i] = '1';
        oddClub[roads[i].first] ^= 1;
        oddClub[roads[i].second] ^= 1;
    }
    settle();
    return lamps;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> roads(m);
    for (auto& [u, v] : roads) cin >> u >> v;
    string s;
    cin >> s;
    cout << smallestLamps(n, roads, s) << '\n';
    return 0;
}
