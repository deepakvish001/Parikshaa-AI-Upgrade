#include <bits/stdc++.h>
using namespace std;

// x and y are the tank coordinates in slope order. Return the least pipe.
long long leastPipe(int n, const vector<int>& x, const vector<int>& y) {
    vector<vector<long long>> cost(n, vector<long long>(n, 0));
    vector<vector<int>> cut(n, vector<int>(n, 0));
    for (int i = 0; i < n; i++) cut[i][i] = i;
    for (int i = n - 2; i >= 0; i--) {
        for (int j = i + 1; j < n; j++) {
            int low = cut[i][j - 1];
            int high = min(cut[i + 1][j], j - 1);
            long long best = LLONG_MAX;
            int where = low;
            for (int k = low; k <= high; k++) {
                long long total = cost[i][k] + cost[k + 1][j] + (x[k + 1] - x[i]) + (y[k] - y[j]);
                if (total < best) best = total, where = k;
            }
            cost[i][j] = best;  // viz: block
            cut[i][j] = where;
        }
    }
    return cost[0][n - 1] + x[0] + y[n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << leastPipe(n, x, y) << '\n';
    return 0;
}
