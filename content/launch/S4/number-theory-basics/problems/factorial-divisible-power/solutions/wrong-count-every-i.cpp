#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        long long n, m;
        cin >> n >> m;
        long long x = m, best = -1;
        for (long long p = 2; x > 1; p++) {
            if (p * p > x) p = x;
            if (x % p) continue;
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            // Correct but slow: count the factors p in every i = 1..n, up to 10^18 numbers
            long long cnt = 0;
            for (long long i = p; i <= n; i += p) {
                long long v = i;
                while (v % p == 0) {
                    v /= p;
                    cnt++;
                }
            }
            if (best == -1 || cnt / e < best) best = cnt / e;
        }
        cout << best << '\n';
    }
    return 0;
}
