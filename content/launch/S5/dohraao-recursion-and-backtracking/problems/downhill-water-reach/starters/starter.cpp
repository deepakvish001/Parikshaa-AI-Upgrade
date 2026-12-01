#include <bits/stdc++.h>
using namespace std;

int n;

// Tanks are 1..n; parent[v] is the tank above v in the pipe tree, 0 for the main tank.
// Return {the largest reach, the sum of all reaches}. The sum can pass 2^31: long long.
// The tree can be 10^5 tanks deep.
pair<long long, long long> waterReach(const vector<int>& parent) {
    // TODO: your code here
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // read the input, solve, print
    cin >> n;
    vector<int> parent(n + 1, 0);
    for (int v = 1; v <= n; v++) cin >> parent[v];
    auto [best, total] = waterReach(parent);
    cout << best << ' ' << total << '\n';
    return 0;
}
