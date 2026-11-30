#include <bits/stdc++.h>
using namespace std;

// Bug (too slow): climbs from every node to the root. On a chain of 10^5 nodes that is
// 0 + 1 + ... + (n - 1), about 5 * 10^9 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> par(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> par[i];
    string out;
    for (int v = 1; v <= n; v++) {
        int steps = 0;
        for (int u = v; u != 1; u = par[u]) steps++;
        out += to_string(steps);
        out += (v == n ? '\n' : ' ');
    }
    cout << out;
    return 0;
}
