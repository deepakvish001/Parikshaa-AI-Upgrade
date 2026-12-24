#include <bits/stdc++.h>
using namespace std;

int worstFee(const vector<int>& f) {
    int n = f.size();
    vector<vector<int>> cost(n + 2, vector<int>(n + 2, 0));
    for (int i = n; i >= 1; i--) {
        for (int j = i; j <= n; j++) {
            int low = INT_MAX;
            for (int k = i; k <= j; k++) low = std::min(low, f[k - 1] + std::max(cost[i][k - 1], cost[k + 1][j]));
            cost[i][j] = low;  // viz: range
        }
    }
    return cost[1][n];
}

int main() {
    int n;
    cin >> n;
    vector<int> f(n);
    for (int& x : f) cin >> x;
    cout << worstFee(f) << '\n';
    return 0;
}
