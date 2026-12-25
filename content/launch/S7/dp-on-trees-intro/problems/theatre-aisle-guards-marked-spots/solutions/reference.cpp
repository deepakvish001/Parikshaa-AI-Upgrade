#include <bits/stdc++.h>
using namespace std;

// parent[i] for i = 2..n; cost[i], need[i] for i = 1..n.
long long guardCost(int n, const vector<int>& parent, const vector<int>& cost, const vector<int>& need) {
    const long long far = 1000000000000000LL;
    vector<long long> here(cost.begin(), cost.end()), below(n + 1, far), none(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        int p = parent[v];
        long long relies = need[v] ? far : none[v];
        here[p] += min({here[v], below[v], none[v]});
        below[p] = min(below[p] + min({here[v], below[v], relies}), none[p] + here[v]);  // viz: merge
        none[p] = min(far, none[p] + min(below[v], relies));  // stays at far: many children would overflow
    }
    if (need[1]) return min(here[1], below[1]);
    return min({here[1], below[1], none[1]});
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> cost(n + 1, 0), need(n + 1, 0), parent(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> cost[i];
    for (int i = 1; i <= n; i++) cin >> need[i];
    for (int i = 2; i <= n; i++) cin >> parent[i];
    cout << guardCost(n, parent, cost, need) << '\n';
    return 0;
}
