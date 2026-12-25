#include <bits/stdc++.h>
using namespace std;

// a[i], b[i] is the window of booth i+1. Return the count modulo 1000000007.
int countOrders(const vector<int>& a, const vector<int>& b) {
    int n = a.size();
    const int MOD = 1000000007;
    vector<int> row(n, 0);
    auto fits = [&](int i, int t) { return a[i] <= t && t <= b[i]; };
    for (int length = 1; length <= n; length++) {
        for (int left = 0; left + length <= n; left++) {
            int right = left + length - 1;
            long long ways = 0;
            if (length == 1) {
                ways = fits(left, 1);
            } else {
                if (fits(left, length)) ways = row[left + 1];
                if (fits(right, length)) ways += row[left];
            }
            row[left] = ways % MOD;  // viz: cell
        }
    }
    return row[0];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> b[i];
    cout << countOrders(a, b) << '\n';
    return 0;
}
