#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    // Primes up to 31623 (31623^2 > 10^9) with a sieve: trial division by primes only.
    const int LIM = 31623;
    vector<bool> mark(LIM + 1, true);
    mark[0] = mark[1] = false;
    for (int i = 2; (long long)i * i <= LIM; i++)
        if (mark[i])
            for (int j = i * i; j <= LIM; j += i) mark[j] = false;
    vector<int> primes;
    for (int i = 2; i <= LIM; i++)
        if (mark[i]) primes.push_back(i);
    int t;
    cin >> t;
    while (t--) {
        long long n;
        cin >> n;
        // p = the smallest prime factor of n (n itself if no prime up to sqrt(n) divides it).
        long long p = n;
        for (int q : primes) {
            if ((long long)q * q > n) break;
            if (n % q == 0) {
                p = q;
                break;
            }
        }
        long long best_a = n / p;  // viz: found
        // a = n / p divides b = n - a, so the first common beat is b itself.
        long long a = best_a;
        long long b = n - a;
        cout << b << " " << a << " " << b << "\n";  // viz: pair
    }
    return 0;
}
