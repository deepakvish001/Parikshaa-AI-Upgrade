#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    vector<long long> Ls(t), Rs(t);
    long long maxR = 1;
    for (int i = 0; i < t; i++) {
        cin >> Ls[i] >> Rs[i];
        maxR = std::max(maxR, Rs[i]);
    }
    // Base primes: every prime up to sqrt(max R) <= 10^6. Exact integer square root, no float error.
    long long top = (long long)sqrtl((long double)maxR);
    while (top * top > maxR) top--;
    while ((top + 1) * (top + 1) <= maxR) top++;
    vector<char> base(top + 1, 1);
    vector<long long> primes;
    for (long long p = 2; p <= top; p++) {
        if (!base[p]) continue;
        primes.push_back(p);
        for (long long m = p * p; m <= top; m += p) base[m] = 0;
    }
    vector<char> seg;
    for (int i = 0; i < t; i++) {
        long long L = Ls[i], R = Rs[i];
        seg.assign(R - L + 1, 1);  // seg[k] stands for the number L + k
        for (long long p : primes) {
            if (p * p > R) break;
            // First multiple of p to cross: at least p * p (so p itself stays), and at least L.
            long long start = std::max(p * p, (L + p - 1) / p * p);  // viz: cross
            for (long long m = start; m <= R; m += p) seg[m - L] = 0;
        }
        if (L == 1) seg[0] = 0;  // 1 is not a prime
        long long cnt = 0;
        for (char c : seg) cnt += c;
        cout << cnt << "\n";  // viz: count
    }
    return 0;
}
