#include <bits/stdc++.h>
using namespace std;

// pairs holds (u, v). Return the ring.
vector<int> danceRing(int n, const vector<pair<int, int>>& pairs) {
    vector<vector<int>> friends(n + 1);
    for (auto [u, v] : pairs) {
        friends[u].push_back(v);
        friends[v].push_back(u);
    }
    vector<int> place(n + 1, -1), looked(n + 1, 0), path = {1};
    place[1] = 0;
    while (true) {
        int last = path.back();
        const vector<int>& row = friends[last];
        int i = looked[last];
        while (i < (int)row.size() && place[row[i]] >= 0) i++;
        looked[last] = i;
        if (i == (int)row.size()) break;
        place[row[i]] = path.size();
        path.push_back(row[i]);  // viz: grow
    }
    int first = 0;
    for (int v : friends[path.back()])
        if (place[v] < (int)path.size() - 2) first = max(first, place[v]);
    return vector<int>(path.begin() + first, path.end());  // viz: close
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& [u, v] : pairs) cin >> u >> v;
    vector<int> ring = danceRing(n, pairs);
    cout << ring.size() << '\n';
    for (size_t i = 0; i < ring.size(); i++) cout << ring[i] << (i + 1 < ring.size() ? ' ' : '\n');
    return 0;
}
