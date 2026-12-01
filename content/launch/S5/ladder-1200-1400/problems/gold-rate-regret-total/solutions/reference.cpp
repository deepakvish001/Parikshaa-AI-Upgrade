#include <bits/stdc++.h>
using namespace std;

// Sorts a[lo..hi) and returns the total regret of the pairs inside it. The regret of a pair with one
// day in each half is added while the two sorted halves are merged.
long long sortCount(vector<long long>& a, vector<long long>& tmp, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    int mid = lo + (hi - lo) / 2;
    long long tot = sortCount(a, tmp, lo, mid) + sortCount(a, tmp, mid, hi);
    long long ls = 0;  // sum of the left values not yet moved to the output
    for (int k = lo; k < mid; k++) ls += a[k];
    int i = lo, k = lo;
    for (int j = mid; j < hi; j++) {
        long long r = a[j];
        while (i < mid && a[i] <= r) {
            ls -= a[i];
            tmp[k++] = a[i++];
        }
        // a[i..mid) are all bigger than r: each pair regrets a[x] - r
        tot += ls - (long long)(mid - i) * r;  // viz: add
        tmp[k++] = r;
    }
    while (i < mid) tmp[k++] = a[i++];
    for (int x = lo; x < hi; x++) a[x] = tmp[x];
    return tot;  // viz: merged
}

long long totalRegret(vector<long long> p) {
    vector<long long> tmp(p.size());
    return sortCount(p, tmp, 0, (int)p.size());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    cout << totalRegret(p) << "\n";
    return 0;
}
