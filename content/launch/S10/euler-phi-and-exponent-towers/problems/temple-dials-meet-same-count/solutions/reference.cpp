#include <bits/stdc++.h>
using namespace std;

// Return for each group the pair {marks, total replacements}.
vector<pair<int, long long>> meetDials(const vector<vector<int>>& groups) {
    int top = 1;
    for (auto& g : groups) for (int v : g) top = v > top ? v : top;
    vector<int> phi(top + 1), depth(top + 1, 0);
    for (int i = 0; i <= top; i++) phi[i] = i;
    for (int p = 2; p <= top; p++) {
        if (phi[p] == p)
            for (int x = p; x <= top; x += p) phi[x] -= phi[x] / p;
    }
    for (int x = 2; x <= top; x++) depth[x] = depth[phi[x]] + 1;
    vector<pair<int, long long>> out;
    for (auto& group : groups) {
        int x = group[0];
        long long total = 0;
        for (int y : group) {
            total += depth[y];
            while (x != y) {
                if (x > y) x = phi[x];  // viz: left
                else y = phi[y];  // viz: right
            }
        }
        out.push_back({x, total - (long long)group.size() * depth[x]});  // viz: done
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<vector<int>> groups(t);
    for (auto& g : groups) {
        int k;
        cin >> k;
        g.resize(k);
        for (int& v : g) cin >> v;
    }
    for (auto& [marks, total] : meetDials(groups)) cout << marks << ' ' << total << '\n';
    return 0;
}
