#include <bits/stdc++.h>
using namespace std;

const long long SHIFT = 1LL << 17;  // van numbers are below 2^17, so a key keeps the distance and the van apart
mt19937 rng(7);

// Return the k-th smallest key (k counts from 1) of a[lo..hi]. The keys are all different.
long long selectKth(vector<long long>& a, int lo, int hi, int k) {
    int r = lo + (int)(rng() % (unsigned)(hi - lo + 1));
    swap(a[r], a[hi]);
    long long pivot = a[hi];
    int store = lo;
    for (int j = lo; j < hi; j++)
        if (a[j] < pivot) swap(a[store++], a[j]);
    swap(a[store], a[hi]);
    int smaller = store - lo;  // viz: split
    if (k <= smaller) return selectKth(a, lo, store - 1, k);
    if (k == smaller + 1) return pivot;  // viz: found
    return selectKth(a, store + 1, hi, k - smaller - 1);
}

pair<int, long long> callVans(const vector<long long>& p, long long x, int k) {
    int n = p.size();
    vector<long long> keys(n);
    for (int i = 0; i < n; i++) {
        long long d = llabs(p[i] - x);
        long long key = d * SHIFT + i;  // viz: key
        keys[i] = key;
    }
    vector<long long> work = keys;
    long long kth = selectKth(work, 0, n - 1, k);
    int van = (int)(kth % SHIFT) + 1;
    // The k nearest vans are exactly the keys up to kth.
    long long total = 0;
    for (long long v : keys)
        if (v <= kth) total += v / SHIFT;
    return {van, total};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long x;
    cin >> n >> k >> x;
    vector<long long> p(n);
    for (auto& v : p) cin >> v;
    auto [van, total] = callVans(p, x, k);
    cout << van << ' ' << total << '\n';
    return 0;
}
