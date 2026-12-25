#include <bits/stdc++.h>
using namespace std;

long long smallestBill(const vector<int>& w) {
    int n = w.size();
    vector<vector<long long>> table(n, vector<long long>(n, 0));
    for (int gap = 2; gap < n; gap++) {
        for (int i = 0; i + gap < n; i++) {
            int j = i + gap;
            long long side = 1LL * w[i] * w[j];
            long long best = LLONG_MAX;
            for (int k = i + 1; k < j; k++) {
                long long total = table[i][k] + table[k][j] + side * w[k];
                if (total < best) best = total;
            }
            table[i][j] = best;  // viz: run
        }
    }
    return (int)table[0][n - 1];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << smallestBill(w) << '\n';
    return 0;
}
