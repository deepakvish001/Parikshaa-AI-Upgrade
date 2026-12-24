#include <bits/stdc++.h>
using namespace std;

// Arrays are 1-indexed; parent[i] and length[i] are set for i >= 2. Return {branch, cost}.
pair<int, long long> bestBranch(const vector<int>& crates, const vector<int>& parent, const vector<int>& length) {
    int n = (int)crates.size() - 1;
    vector<long long> far(n + 1, 0), cost(n + 1, 0), sub(crates.begin(), crates.end());
    for (int v = 2; v <= n; v++) {
        far[v] = far[parent[v]] + length[v];
        cost[1] += crates[v] * far[v];
    }
    for (int v = n; v >= 2; v--) sub[parent[v]] += sub[v];
    int best = 1;
    for (int v = 2; v <= n; v++) {
        cost[v] = cost[parent[v]] + length[v] * (sub[1] - 2 * sub[v]);
        if (cost[v] < cost[best]) best = v;  // viz: move
    }
    return {best, cost[best]};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> crates(n + 1, 0), parent(n + 1, 0), length(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> crates[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> length[i];
    auto [branch, cost] = bestBranch(crates, parent, length);
    cout << branch << ' ' << cost << '\n';
    return 0;
}
