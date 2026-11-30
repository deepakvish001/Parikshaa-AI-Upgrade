#include <bits/stdc++.h>
using namespace std;

// Bug: a sliding window that grows on the right and shrinks on the left while the total is above
// k. That only works when every value is positive. With losses (negative days) a window can come
// back to k after it was too big, and many stretches are never looked at.
int main() {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    vector<long long> a(n);
    for (auto& x : a)
        if (scanf("%lld", &x) != 1) return 0;
    long long sum = 0, ans = 0;
    int l = 0;
    for (int r = 0; r < n; r++) {
        sum += a[r];
        while (l <= r && sum > k) sum -= a[l++];
        if (sum == k && l <= r) ans++;
    }
    printf("%lld\n", ans);
    return 0;
}
