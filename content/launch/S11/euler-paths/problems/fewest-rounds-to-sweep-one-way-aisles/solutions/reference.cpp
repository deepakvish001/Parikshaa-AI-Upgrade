#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& root, int x) {
    while (root[x] != x) x = root[x] = root[root[x]];
    return x;
}
// aisles[i] = {a, b} is aisle i + 1. Return the rounds as lists of aisle numbers.
vector<vector<int>> sweepRounds(int n, const vector<pair<int, int>>& aisles) {
    int m = aisles.size();
    vector<vector<int>> out(n + 1), waiting(n + 1), rounds;
    vector<int> ahead(m), extra(n + 1, 0), root(n + 1), at(n + 1, 0);
    for (int i = 0; i <= n; i++) root[i] = i;
    for (int i = 0; i < m; i++) {
        auto [a, b] = aisles[i];
        ahead[i] = b;
        out[a].push_back(i);
        extra[a]++;
        extra[b]--;
        root[findRoot(root, a)] = findRoot(root, b);
    }
    for (int door = 1; door <= n; door++)
        for (int k = 0; k < -extra[door]; k++) waiting[findRoot(root, door)].push_back(door);
    for (int door = 1; door <= n; door++)
        for (int k = 0; k < extra[door]; k++) {
            int group = findRoot(root, door);
            int source = waiting[group].back();
            waiting[group].pop_back();
            out[source].push_back(ahead.size());  // viz: pretend
            ahead.push_back(door);
        }
    for (int start = 1; start <= n; start++) {
        if (at[start] == (int)out[start].size()) continue;
        vector<pair<int, int>> stk = {{start, -1}};
        vector<int> circuit;
        while (!stk.empty()) {
            auto [door, came] = stk.back();
            if (at[door] < (int)out[door].size()) {
                int e = out[door][at[door]++];
                stk.push_back({ahead[e], e});
            } else {
                stk.pop_back();
                if (came >= 0) circuit.push_back(came);
            }
        }
        reverse(circuit.begin(), circuit.end());
        for (int k = 0; k < (int)circuit.size(); k++)
            if (circuit[k] >= m) {
                rotate(circuit.begin(), circuit.begin() + k + 1, circuit.end());
                break;
            }
        vector<int> walk;
        for (int e : circuit) {
            if (e < m) {
                walk.push_back(e + 1);
            } else {
                rounds.push_back(walk);  // viz: cut
                walk.clear();
            }
        }
        if (!walk.empty()) rounds.push_back(walk);
    }
    return rounds;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> aisles(m);
    for (auto& e : aisles) cin >> e.first >> e.second;
    vector<vector<int>> rounds = sweepRounds(n, aisles);
    cout << rounds.size() << '\n';
    for (auto& walk : rounds) {
        cout << walk.size();
        for (int x : walk) cout << ' ' << x;
        cout << '\n';
    }
    return 0;
}
