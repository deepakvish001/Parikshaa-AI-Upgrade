#include <bits/stdc++.h>
using namespace std;

// Stone i is at (x[i], y[i]). Return the number of fair bunds.
long long countBunds(long long m, vector<long long> x, vector<long long> y) {
    int n = x.size();
    vector<long long> pre(n, 0);
    for (int turn = 0; turn < 2; turn++) {
        for (int k = 1; k < n; k++) {
            pre[k] = pre[k - 1] + (x[k - 1] - x[0]) * (y[k] - y[0]) - (y[k - 1] - y[0]) * (x[k] - x[0]);
        }
        if (pre[n - 1] >= 0) break;
        reverse(x.begin(), x.end());
        reverse(y.begin(), y.end());
    }
    long long whole = pre[n - 1];
    auto part = [&](int i, int j) {
        return pre[j] - pre[i] + (x[j] - x[0]) * (y[i] - y[0]) - (y[j] - y[0]) * (x[i] - x[0]);
    };
    long long good = 0;
    int low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        low = max(low, i + 1);
        while (low < n && (double)part(i, low) < (double)m) low++;
        high = max(high, i + 1);
        while (high < n && (double)part(i, high) <= (double)whole - (double)m) high++;
        good += max(0, high - low);  // viz: range
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long m;
    cin >> n >> m;
    vector<long long> x(n), y(n);
    for (int i = 0; i < n; i++) cin >> x[i] >> y[i];
    cout << countBunds(m, x, y) << '\n';
    return 0;
}
