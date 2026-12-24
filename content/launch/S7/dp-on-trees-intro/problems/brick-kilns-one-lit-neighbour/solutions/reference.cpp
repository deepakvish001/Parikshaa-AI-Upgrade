#include <bits/stdc++.h>
using namespace std;

// parent[i] for i = 2..n, bricks[i] for i = 1..n.
long long mostBricks(int n, const vector<int>& parent, const vector<int>& bricks) {
    vector<long long> off(n + 1, 0), alone(bricks.begin(), bricks.end());
    vector<long long> paired(n + 1, -1000000000000LL);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        off[p] += max({off[v], alone[v], paired[v]});
        paired[p] = max(paired[p] + off[v], alone[p] + alone[v]);  // viz: merge
        alone[p] += off[v];
    }
    return max({off[1], alone[1], paired[1]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> bricks(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> bricks[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << mostBricks(n, parent, bricks) << '\n';
    return 0;
}
