#include <bits/stdc++.h>
using namespace std;

const long long P = 1000000007;

// Return the number of sub-crystals that are not enlarged, thinness at most n, modulo P.
long long countSubCrystals(long long n) {
    const long long INV3 = 333333336;
    int size = (int)min(n, (long long)(0.5 * pow((double)n, 2.0 / 3)) + 40);
    vector<long long> sigma(size + 1, 0);  // sums of divisors, then their prefix sums
    for (int i = 1; i <= size; i++)
        for (int j = i; j <= size; j += i) sigma[j] += i;
    for (int i = 1; i <= size; i++) sigma[i] = (sigma[i] + sigma[i - 1]) % P;
    int far = (int)(n / size);
    vector<long long> big(far + 1, 0);  // big[j]: the prefix sum of sigma up to n / j
    for (int j = 1; j <= far; j++) {
        long long x = n / j, s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = 0;
        for (long long i = 1; i <= s; i++) {
            long long q = x / i;
            value += (q * (q + 1) / 2 + i * q) % P;
        }
        value %= P;
        big[j] = (value + P - s * (s + 1) / 2 % P * s % P) % P;
    }
    int cube = 1;
    while ((long long)(cube + 1) * (cube + 1) * (cube + 1) <= n) cube++;
    vector<int> mu(cube + 1, 0);
    mu[1] = 1;
    for (int i = 1; i <= cube; i++)
        for (int j = 2 * i; j <= cube; j += i) mu[j] -= mu[i];
    long long total = 0;
    for (long long k = 1; k <= cube; k++) {
        if (mu[k] == 0) continue;
        int p = 2;
        while (k > 1 && k % p) p++;
        if (k > 1 && k != p) continue;
        long long k3 = k * k * k, m = n / k3, before = 0;
        for (long long left = 1; left <= m;) {
            long long v = m / left, right = m / v;
            long long upto = right * (right + 1) / 2 % P * (2 * right + 1) % P * INV3 % P;
            long long inner = v <= size ? sigma[v] : big[k3 * left];
            total = (total + mu[k] * ((upto - before + P) % P * inner % P) + P) % P;  // viz: block
            before = upto;
            left = right + 1;
        }
    }
    return total;
}

int main() {
    long long n;
    cin >> n;
    cout << countSubCrystals(n) << '\n';
    return 0;
}
