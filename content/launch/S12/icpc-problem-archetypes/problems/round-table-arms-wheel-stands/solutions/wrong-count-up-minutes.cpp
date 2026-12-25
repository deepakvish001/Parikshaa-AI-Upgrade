#include <bits/stdc++.h>
using namespace std;

// a has n values around a ring. Return the smallest number of minutes.
long long minMinutes(int n, int k, const vector<long long>& a) {
    if (n == 1) return a[0];
    long long busy = min(k, n / 2);
    long long best = 0, total = 0;
    for (int i = 0; i < n; i++) {
        long long pairSum = a[i] + a[(i + 1) % n];  // viz: pair
        best = std::max(best, pairSum);
        total += a[i];
    }
    volatile long long t = best;
    while (t * busy < total) t = t + 1;
    return t;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << minMinutes(n, k, a) << '\n';
    return 0;
}
