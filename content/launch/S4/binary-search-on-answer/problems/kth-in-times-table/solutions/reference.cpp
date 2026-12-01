#include <bits/stdc++.h>
using namespace std;

// How many cells of the chart are <= x. Line i of the short side (i = 1..r) holds
// i, 2i, 3i, ..., c*i, so min(c, x / i) of its cells are <= x. Stop once the count reaches k.
long long cells_upto(long long x, long long r, long long c, long long k) {
    long long total = 0;
    for (long long i = 1; i <= r; i++) {
        long long t = x / i;
        if (t == 0) break;
        total += (t < c ? t : c);
        if (total >= k) break;
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n, m, k;
    cin >> n >> m >> k;
    long long r = (n < m ? n : m), c = (n < m ? m : n);   // loop over the short side
    // First true: the smallest x with at least k cells <= x. That x is the k-th number.
    long long lo = 1, hi = n * m;   // n * m is up to 10^14: 64-bit
    long long ans = hi;
    while (lo <= hi) {
        long long mid = lo + (hi - lo) / 2;
        long long cnt = cells_upto(mid, r, c, k);
        if (cnt >= k) {
            ans = mid;   // viz: enough
            hi = mid - 1;
        } else {
            lo = mid + 1;   // viz: too-few
        }
    }
    cout << ans << '\n';   // viz: answer
    return 0;
}
