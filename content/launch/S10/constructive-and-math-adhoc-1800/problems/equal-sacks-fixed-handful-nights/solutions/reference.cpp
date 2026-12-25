#include <bits/stdc++.h>
using namespace std;

long long fewestNights(int n, int k, const vector<int>& a) {
    long long total = 0, low = a[0], high = a[0];
    for (int x : a) {
        total += x;
        low = min<long long>(low, x);
        high = max<long long>(high, x);
    }
    if (low == high) return 0;
    if (n == k) return -1;
    long long need = total - k * low;
    long long start = max(high, (need + n - k - 1) / (n - k));
    for (long long target = start; target < start + k; target++) {
        long long rest = n * target - total;  // viz: try
        if (rest % k == 0) return rest / k;
    }
    return -1;
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << fewestNights(n, k, a) << '\n';
    return 0;
}
