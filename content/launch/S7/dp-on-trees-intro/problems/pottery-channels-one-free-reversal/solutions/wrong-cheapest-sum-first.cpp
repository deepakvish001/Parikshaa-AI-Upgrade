#include <bits/stdc++.h>
using namespace std;

// parent[i], up[i], cost[i] for i = 2..n. Return {shed, amount}.
pair<int, long long> clayShed(int n, const vector<int>& parent, const vector<int>& up, const vector<int>& cost) {
    vector<int> sub(n + 1, 0), one(n + 1, 0), two(n + 1, 0), side(n + 1, 0), path(n + 1, 0);
    vector<long long> total(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        int branch = max(sub[v], up[v] ? cost[v] : 0);
        if (branch > one[p]) {
            two[p] = one[p];
            one[p] = branch;
        } else if (branch > two[p]) {
            two[p] = branch;
        }
        sub[p] = one[p];
        total[1] += up[v] ? cost[v] : 0;
    }
    int best = 1;
    long long pay = total[1] - sub[1];
    for (int v = 2; v <= n; v++) {
        int p = parent[v];
        total[v] = total[p] + (up[v] ? -cost[v] : cost[v]);
        int branch = max(sub[v], up[v] ? cost[v] : 0);
        side[v] = max(side[p], branch == one[p] ? two[p] : one[p]);
        path[v] = max(path[p], up[v] ? 0 : cost[v]);
        long long now = total[v] - max({side[v], path[v], sub[v]});  // viz: move
        if (total[v] < total[best]) {
            pay = now;
            best = v;
        }
    }
    return {best, pay};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> parent(n + 1, 0), up(n + 1, 0), cost(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i];
    for (int i = 2; i <= n; i++) cin >> up[i];
    for (int i = 2; i <= n; i++) cin >> cost[i];
    auto [shed, amount] = clayShed(n, parent, up, cost);
    cout << shed << ' ' << amount << '\n';
    return 0;
}
