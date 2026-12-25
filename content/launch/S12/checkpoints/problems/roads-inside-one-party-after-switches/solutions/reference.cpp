#include <bits/stdc++.h>
using namespace std;

// party[0] is unused. Return the number of friendly roads after each change {v, p}.
vector<int> friendlyRoads(vector<int> party, const vector<pair<int, int>>& roads, const vector<pair<int, int>>& changes) {
    int n = party.size() - 1;
    vector<vector<int>> near(n + 1), bigs(n + 1), table(n + 1);
    for (auto& r : roads) {
        near[r.first].push_back(r.second);
        near[r.second].push_back(r.first);
    }
    int limit = sqrt((double)roads.size());
    for (int v = 1; v <= n; v++)
        if ((int)near[v].size() > limit) {
            table[v].assign(51, 0);
            for (int u : near[v]) {
                table[v][party[u]]++;
                bigs[u].push_back(v);
            }
        }
    int same = 0;
    for (auto& r : roads) same += party[r.first] == party[r.second];
    vector<int> out;
    for (auto& [v, p] : changes) {
        int old = party[v], gain = 0;
        if (!table[v].empty()) {
            gain = table[v][p] - table[v][old];
        } else {
            for (int u : near[v]) gain += (party[u] == p) - (party[u] == old);
        }
        same += gain;  // viz: change
        party[v] = p;
        for (int u : bigs[v]) {
            table[u][old]--;
            table[u][p]++;  // viz: tell
        }
        out.push_back(same);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, q;
    cin >> n >> m >> q;
    vector<int> party(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> party[i];
    vector<pair<int, int>> roads(m), changes(q);
    for (auto& r : roads) cin >> r.first >> r.second;
    for (auto& c : changes) cin >> c.first >> c.second;
    for (int x : friendlyRoads(party, roads, changes)) cout << x << '\n';
    return 0;
}
