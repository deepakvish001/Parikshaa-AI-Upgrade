#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): quickselect that always takes the last key as the pivot. When the keys
// arrive already sorted, every split removes one key only, so it does about n^2 / 2 steps.
long long selectKth(vector<long long>& a, int lo, int hi, int k) {
    while (true) {
        long long pivot = a[hi];
        int store = lo;
        for (int j = lo; j < hi; j++)
            if (a[j] < pivot) swap(a[store++], a[j]);
        swap(a[store], a[hi]);
        int smaller = store - lo;
        if (k <= smaller) hi = store - 1;
        else if (k == smaller + 1) return pivot;
        else { k -= smaller + 1; lo = store + 1; }
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long x;
    cin >> n >> k >> x;
    vector<long long> keys(n);
    for (int i = 0; i < n; i++) {
        long long p;
        cin >> p;
        keys[i] = llabs(p - x) * (1LL << 17) + i;
    }
    vector<long long> work = keys;
    long long kth = selectKth(work, 0, n - 1, k);
    long long total = 0;
    for (long long v : keys) if (v <= kth) total += v >> 17;
    cout << (kth & ((1LL << 17) - 1)) + 1 << ' ' << total << '\n';
    return 0;
}
