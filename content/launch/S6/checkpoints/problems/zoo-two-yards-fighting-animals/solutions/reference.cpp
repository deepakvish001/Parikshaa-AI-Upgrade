#include <bits/stdc++.h>
using namespace std;

// fights holds {u, v}. Return {vet, sunny}.
pair<int, int> splitYards(int n, const vector<pair<int, int>>& fights) {
    vector<vector<int>> adj(n + 1);
    for (auto [u, v] : fights) {
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    vector<int> side(n + 1, -1);
    int vet = 0, sunny = 0;
    for (int s = 1; s <= n; s++) {
        if (side[s] >= 0) continue;
        side[s] = 0;
        vector<int> group{s};
        int colours[2] = {1, 0};
        bool ok = true;
        for (int i = 0; i < (int)group.size(); i++) {
            int x = group[i];
            for (int y : adj[x]) {
                if (side[y] < 0) {
                    side[y] = 1 - side[x];
                    colours[side[y]]++;
                    group.push_back(y);  // viz: paint
                } else if (side[y] == side[x]) {
                    ok = false;
                }
            }
        }
        if (ok) sunny += std::max(colours[0], colours[1]);
        else vet += group.size();
    }
    return {vet, sunny};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> fights(m);
    for (auto& f : fights) cin >> f.first >> f.second;
    auto [vet, sunny] = splitYards(n, fights);
    cout << vet << ' ' << sunny << '\n';
    return 0;
}
