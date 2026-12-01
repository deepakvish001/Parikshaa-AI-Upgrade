#include <bits/stdc++.h>
using namespace std;

// Count the stretches l..r with max - min <= d. For each r the good left ends are left..r, so we
// add r - left + 1. Two int[] deques of indices: hi (values falling) and lo (values rising).
long long countSteady(const vector<int>& v, int d) {
    int n = v.size();
    vector<int> hi(n), lo(n);
    int hh = 0, ht = 0, lh = 0, lt = 0;  // heads and tails
    int left = 0;
    long long total = 0;  // up to n(n+1)/2, about 5 * 10^9: needs 64 bits
    for (int r = 0; r < n; r++) {
        while (ht > hh && v[hi[ht - 1]] <= v[r]) ht--;
        hi[ht++] = r;
        while (lt > lh && v[lo[lt - 1]] >= v[r]) lt--;
        lo[lt++] = r;
        while (v[hi[hh]] - v[lo[lh]] > d) {
            left++;  // the stretch left..r is too shaky: drop the oldest reading
            if (hi[hh] < left) hh++;
            if (lo[lh] < left) lh++;
        }
        total += r - left + 1;  // viz: count
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> v(n);
    for (auto& x : v) cin >> x;
    cout << countSteady(v, d) << '\n';
    return 0;
}
