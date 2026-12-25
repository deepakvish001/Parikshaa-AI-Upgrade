#include <bits/stdc++.h>
using namespace std;

long long leastLabour(int n, const vector<int>& len) {
    vector<long long> total(n + 1, 0);
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + len[i];
    vector<vector<long long>> cost(n, vector<long long>(n, 0));
    for (int size = 2; size <= n; size++) {
        for (int i = 0; i + size <= n; i++) {
            int j = i + size - 1;
            long long best = LLONG_MAX;
            for (int k = i; k < j; k++) {
                long long longer = std::max(total[k + 1] - total[i], total[j + 1] - total[k + 1]);
                long long value = cost[i][k] + cost[k + 1][j] + longer;
                if (value < best) best = value;
            }
            cost[i][j] = best;  // viz: block
        }
    }
    return cost[0][n - 1];
}

int main() {
    int n;
    cin >> n;
    vector<int> len(n);
    for (int& x : len) cin >> x;
    cout << leastLabour(n, len) << '\n';
    return 0;
}
