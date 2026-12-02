#include <bits/stdc++.h>
using namespace std;

// C++ "/" rounds towards 0. For n > 0 these fix it to round down / up.
long long floorDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s < 0) q--;  // s / n was rounded up towards 0, step down
    return q;
}

long long ceilDiv(long long s, long long n) {
    long long q = s / n;
    if (s % n != 0 && s > 0) q++;  // s / n was rounded down towards 0, step up
    return q;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    long long s = 0;  // up to 2 * 10^17 in size: long long
    for (int i = 0; i < n; i++) {
        s += a[i];  // viz: add
    }
    long long lo = floorDiv(s, n);  // viz: floor
    long long hi = ceilDiv(s, n);  // viz: ceil
    cout << lo << " " << hi << "\n";
    return 0;
}
