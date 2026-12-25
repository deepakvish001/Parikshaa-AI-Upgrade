#include <bits/stdc++.h>
using namespace std;

// corridors: pairs (u, v). Return a string of > and <, one per corridor.
string orientCorridors(int n, const vector<pair<int, int>>& corridors) {
    int m = corridors.size();
    vector<vector<int>> at(n + 1);
    vector<int> cross;
    for (int e = 0; e < m; e++) {
        auto [u, v] = corridors[e];
        at[u].push_back(e);
        at[v].push_back(e);
        cross.push_back(u ^ v);
    }
    for (int door = 1; door <= n; door++)
        if (at[door].size() % 2) {
            at[0].push_back(cross.size());
            at[door].push_back(cross.size());
            cross.push_back(door);
        }
    vector<char> used(cross.size(), 0);
    string way(m, '>');
    vector<size_t> spot(n + 1, 0);
    for (int start = 0; start <= n; start++) {
        int x = start;
        while (true) {
            while (spot[x] < at[x].size() && used[at[x][spot[x]]]) spot[x]++;
            if (spot[x] == at[x].size()) break;
            int e = at[x][spot[x]];
            used[e] = 1;  // viz: walk
            if (e < m) way[e] = x == corridors[e].first ? '>' : '<';
            x ^= cross[e];
        }
    }
    return way;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> corridors(m);
    for (auto& c : corridors) cin >> c.first >> c.second;
    cout << orientCorridors(n, corridors) << '\n';
    return 0;
}
