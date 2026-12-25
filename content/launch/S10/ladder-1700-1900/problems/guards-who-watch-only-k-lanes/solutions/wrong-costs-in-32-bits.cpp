#include <bits/stdc++.h>
using namespace std;

// parent[i - 2] is the parent of junction i
long long minGuardCost(int n, int K, const vector<int>& cost, const vector<int>& parent) {
    vector<long long> base(n + 1, 0);
    vector<vector<long long>> savings(n + 1);
    for (int v = n; v > 1; v--) {
        vector<long long>& s = savings[v];
        sort(s.rbegin(), s.rend());
        long long withGuard = base[v] + cost[v - 1], held = withGuard, open = withGuard;
        for (int k = 0; k < (int)s.size() && k < K; k++) {
            open -= s[k];
            if (k + 1 < K) held -= s[k];
        }
        long long best = min(base[v], open);  // viz: node
        int p = parent[v - 2];
        base[p] += held;
        if (held > best) savings[p].push_back(held - best);
    }
    vector<long long>& s = savings[1];
    sort(s.rbegin(), s.rend());
    long long open = base[1] + cost[0];
    for (int k = 0; k < (int)s.size() && k < K; k++) open -= s[k];
    return (int)min(base[1], open);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, K;
    cin >> n >> K;
    vector<int> cost(n), parent(n - 1);
    for (int& x : cost) cin >> x;
    for (int& x : parent) cin >> x;
    cout << minGuardCost(n, K, cost, parent) << '\n';
    return 0;
}
