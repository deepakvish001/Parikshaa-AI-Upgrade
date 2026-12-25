#include <bits/stdc++.h>
using namespace std;

// Junctions are 1..n; index 0 of every vector is unused, parent[1] and len[1] are 0.
long long leastTotal(int n, const vector<int>& weight, const vector<int>& check, const vector<int>& parent, const vector<int>& len) {
    vector<vector<int>> kids(n + 1);
    vector<long long> mass(n + 1, 0), spent(n + 1, 0), cost(n + 1, 0);
    for (int v = n; v >= 1; v--) {
        long long now = check[v], total = (long long)weight[v] * check[v], heavy = weight[v];
        sort(kids[v].begin(), kids[v].end(), [&](int x, int y) {
            return (spent[x] + 2 * len[x]) * mass[y] < (spent[y] + 2 * len[y]) * mass[x];
        });
        for (int c : kids[v]) {
            total += mass[c] * (now + len[c]) + cost[c];  // viz: child
            now += 2 * len[c] + spent[c];
            heavy += mass[c];
        }
        mass[v] = heavy;
        spent[v] = now;
        cost[v] = total;
        if (v > 1) kids[parent[v]].push_back(v);  // viz: up
    }
    return cost[1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> weight(n + 1, 0), check(n + 1, 0), parent(n + 1, 0), len(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> weight[i];
    for (int i = 1; i <= n; i++) cin >> check[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> len[i];
    cout << leastTotal(n, weight, check, parent, len) << '\n';
    return 0;
}
