#include <bits/stdc++.h>
using namespace std;

// parent[i], toll[i] are for spots 2..n. Return the smallest budget.
long long smallestBudget(int n, int k, const vector<int>& parent, const vector<int>& toll) {
    vector<long long> total(n + 1, 0), cost(n + 1, 0);
    vector<int> biggest(n + 1, 0);
    for (int i = 2; i <= n; i++) {
        int p = parent[i];
        total[i] = total[p] + toll[i];
        biggest[i] = max(biggest[p], toll[i]);
        cost[i] = total[i] - biggest[i];  // viz: trip
    }
    sort(cost.begin() + 1, cost.end());
    return cost[k];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> parent(n + 1, 0), toll(n + 1, 0);
    for (int i = 2; i <= n; i++) cin >> parent[i] >> toll[i];
    cout << smallestBudget(n, k, parent, toll) << '\n';
    return 0;
}
