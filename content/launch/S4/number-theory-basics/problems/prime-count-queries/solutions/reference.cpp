#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> ns(q);
    int m = 1;
    for (int i = 0; i < q; i++) {
        cin >> ns[i];
        m = max(m, ns[i]);
    }
    // isPrime[x] is true when x is prime. 0 and 1 are not prime.
    vector<char> isPrime(m + 1, 1);
    isPrime[0] = 0;
    isPrime[1] = 0;
    for (long long p = 2; p * p <= m; p++) {
        if (isPrime[p]) {
            // Start at p * p (64-bit): the smaller multiples were crossed by smaller primes.
            for (long long j = p * p; j <= m; j += p) isPrime[j] = 0;  // viz: cross
        }
    }
    // cnt[x] = how many primes are in 1..x.
    vector<int> cnt(m + 1, 0);
    for (int x = 1; x <= m; x++) cnt[x] = cnt[x - 1] + isPrime[x];
    string out;
    for (int i = 0; i < q; i++) {
        out += to_string(cnt[ns[i]]);  // viz: answer
        out += '\n';
    }
    cout << out;
    return 0;
}
