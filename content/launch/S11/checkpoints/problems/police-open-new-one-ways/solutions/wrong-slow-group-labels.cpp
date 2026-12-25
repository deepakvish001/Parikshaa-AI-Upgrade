#include <bits/stdc++.h>
using namespace std;

int findRoot(vector<int>& root, int x) {
    while (root[x] != x) {
        root[x] = root[root[x]];
        x = root[x];
    }
    return x;
}

// streets holds {u, v}. Return the fewest new streets.
int newStreets(int n, const vector<pair<int, int>>& streets) {
    vector<int> root(n + 1), balance(n + 1, 0), surplus(n + 1, 0), used(n + 1, 0);
    for (int x = 0; x <= n; x++) root[x] = x;
    for (auto [u, v] : streets) {
        balance[u]++;
        balance[v]--;
        used[u] = used[v] = 1;
        }
    for (bool changed = true; changed;) {
        changed = false;
        for (auto [u, v] : streets) {
            if (root[u] == root[v]) continue;
            int low = min(root[u], root[v]);
            root[u] = root[v] = low;
            changed = true;
        }
    }
    for (int x = 1; x <= n; x++)
        if (balance[x] > 0) surplus[findRoot(root, x)] += balance[x];
    int total = 0;
    for (int x = 1; x <= n; x++) {
        if (used[x] && findRoot(root, x) == x) {
            total += surplus[x] > 0 ? surplus[x] : 1;  // viz: group
        }
    }
    return total - 1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> streets(m);
    for (auto& s : streets) cin >> s.first >> s.second;
    cout << newStreets(n, streets) << '\n';
    return 0;
}
