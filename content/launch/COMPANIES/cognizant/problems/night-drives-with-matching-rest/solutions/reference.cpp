#include <bits/stdc++.h>
using namespace std;

// Return the largest total pay under the run and rest rule.
long long bestPay(const vector<int>& a) {
    int n = a.size();
    vector<long long> topOne(n + 4, 0), topTwo(n + 4, 0);
    for (int i = 0; i < n; i++) {
        // slot i + 4 holds the best total up to night i; earlier slots are zero
        long long one = a[i] + max(topOne[i + 2], topTwo[i + 1]);  // viz: single
        long long two = 0;
        if (i >= 1) two = (long long)a[i] + a[i - 1] + max(topOne[i + 1], topTwo[i]);  // viz: double
        topOne[i + 4] = max(topOne[i + 3], one);
        topTwo[i + 4] = max(topTwo[i + 3], two);
    }
    return max(topOne[n + 3], topTwo[n + 3]);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << bestPay(a) << '\n';
    return 0;
}
