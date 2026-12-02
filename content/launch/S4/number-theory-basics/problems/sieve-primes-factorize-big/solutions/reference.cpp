#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> xs(q);
    long long mx = 1;
    for (auto& x : xs) {
        cin >> x;
        mx = std::max(mx, x);
    }
    // Sieve of Eratosthenes up to the square root of the largest x (at most 10^6).
    long long lim = 2;
    while ((lim + 1) * (lim + 1) <= mx) lim++;
    vector<char> isP(lim + 1, 1);
    isP[0] = isP[1] = 0;
    for (long long i = 2; i * i <= lim; i++)
        if (isP[i])
            for (long long j = i * i; j <= lim; j += i) isP[j] = 0;
    vector<long long> primes;
    for (long long i = 2; i <= lim; i++)
        if (isP[i]) primes.push_back(i);
    string out;
    for (long long x : xs) {
        long long orig = x;
        string parts;
        long long d = 1;
        for (long long p : primes) {
            if (p * p > orig) break;  // only primes up to sqrt(x) can be small factors
            if (x % p != 0) continue;
            int e = 0;
            while (x % p == 0) {
                x /= p;
                e++;
            }
            parts += " " + to_string(p) + "^" + to_string(e);
            d *= e + 1;  // viz: factor
        }
        if (x > 1) {
            // every prime factor of what is left is above sqrt(x), so it is 1 prime
            parts += " " + to_string(x) + "^1";
            d *= 2;  // viz: left
        }
        out += to_string(d) + parts + "\n";  // viz: line
    }
    cout << out;
    return 0;
}
