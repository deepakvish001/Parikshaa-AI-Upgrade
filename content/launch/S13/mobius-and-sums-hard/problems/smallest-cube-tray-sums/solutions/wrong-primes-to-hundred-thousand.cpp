#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;

vector<long long> primes;
long long total;

// 1 + 2 + ... + x
long long triangle(long long x) {
    return x % 2 == 0 ? (x / 2) % MOD * ((x + 1) % MOD) % MOD : x % MOD * (((x + 1) / 2) % MOD) % MOD;
}

// rest = n / k and h = h(k); primes from index first on may still be used
void walk(long long rest, long long h, size_t first) {
    total = (total + h * triangle(rest)) % MOD;  // viz: visit
    for (size_t i = first; i < primes.size(); i++) {
        long long p = primes[i], left = rest / (p * p);
        if (left == 0) break;
        long long side = p;
        for (int e = 2; left > 0; e++, left /= p) {
            if (e % 3 == 1) {
                side *= p;
                continue;
            }
            walk(left, h * (side % MOD) % MOD * (1 - p + MOD) % MOD, i + 1);
        }
    }
}

// Return the sum of the smallest sides for the teams 1..n, modulo MOD.
long long sumOfSides(long long n) {
    long long top = (long long)sqrt((double)n);
    while (top * top > n) top--;
    while ((top + 1) * (top + 1) <= n) top++;
    top = min(top, 100000LL);
    vector<char> composite(top + 1, 0);
    for (long long p = 2; p <= top; p++) {
        if (composite[p]) continue;
        primes.push_back(p);
        for (long long j = p * p; j <= top; j += p) composite[j] = 1;
    }
    total = 0;
    walk(n, 1, 0);
    return total;
}

int main() {
    long long n;
    cin >> n;
    cout << sumOfSides(n) << '\n';
    return 0;
}
