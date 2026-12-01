#include <bits/stdc++.h>
using namespace std;

// Bug: (mid - i) * r is computed in int. With 50000 bigger left days and a price of 10^6 the product
// is 5 * 10^10, which wraps round before it reaches the long long total.
long long sortCount(vector<int>& a, vector<int>& tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = lo + (hi - lo) / 2;
    long long tot = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid, hi);
    long long ls = 0;
    for (int k = lo; k < mid; k++) ls += a[k];
    int i = lo, k = lo;
    for (int j = mid; j < hi; j++) {
        int r = a[j];
        while (i < mid && a[i] <= r) {
            ls -= a[i];
            tmp[k++] = a[i++];
        }
        tot += ls - (mid - i) * r;
        tmp[k++] = r;
    }
    while (i < mid) tmp[k++] = a[i++];
    for (int x = lo; x < hi; x++) a[x] = tmp[x];
    return tot;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> p(n), tmp(n);
    for (auto& v : p) cin >> v;
    cout << sortCount(p, tmp, 0, n) << "\n";
    return 0;
}
