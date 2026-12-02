#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    const int LIMIT = 1000000;
    vector<char> composite(LIMIT + 1, 0);
    vector<int> primes;
    for (int i = 2; i <= LIMIT; i++) {
        if (composite[i]) continue;
        primes.push_back(i);
        for (long long j = (long long)i * i; j <= LIMIT; j += i) composite[j] = 1;
    }
    int q;
    cin >> q;
    while (q--) {
        long long n, m;
        cin >> n >> m;
        long long x = m, best = -1;
        for (int p : primes) {
            if ((long long)p * p > x) break;
            if (x % p) continue;
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            long long cnt = 0, t = n;
            while (t > 0) {
                t /= p;
                cnt += t;
            }
            if (best == -1 || cnt / e < best) best = cnt / e;
        }
        // Bug: the leftover x > 1 (a prime factor bigger than sqrt of what was left) is never used
        if (best == -1) best = 0;
        cout << best << '\n';
    }
    return 0;
}
