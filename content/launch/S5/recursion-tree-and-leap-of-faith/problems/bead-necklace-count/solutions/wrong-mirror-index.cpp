#include <bits/stdc++.h>
using namespace std;

// Wrong: off by one in the mirror. Bead mid + j of N(k) mirrors bead mid - j of N(k - 1),
// so after q = p - mid beads of the second half, the untouched beads of N(k - 1) are the
// first 2^k - 1 - p. This code uses 2^k - p, one bead too many.
long long redPrefix(int k, long long p) {
    if (k == 1) return p;
    long long mid = 1LL << (k - 1);
    if (p < mid) return redPrefix(k - 1, p);
    long long q = p - mid;
    return q + redPrefix(k - 1, (1LL << k) - p);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int k;
        long long p;
        cin >> k >> p;
        cout << redPrefix(k, p) << '\n';
    }
    return 0;
}
