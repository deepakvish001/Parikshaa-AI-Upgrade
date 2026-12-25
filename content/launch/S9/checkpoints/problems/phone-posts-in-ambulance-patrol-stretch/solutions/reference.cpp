#include <bits/stdc++.h>
using namespace std;

// Help posts stand at every multiple of k. Return the smallest length to add to [l, r].
long long minExtension(long long l, long long r, long long k, long long m) {
    long long first = l / k;
    if (first * k < l) first++;
    long long last = r / k;
    if (last * k > r) last--;
    long long need = m - (last - first + 1);  // viz: count
    if (need <= 0) return 0;
    long long left = l - (first - 1) * k;
    long long right = (last + 1) * k - r;
    if (need == 1) return left < right ? left : right;
    return left + right + (need - 2) * k;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long l, r, k, m;
        cin >> l >> r >> k >> m;
        cout << minExtension(l, r, k, m) << '\n';
    }
    return 0;
}
