#include <bits/stdc++.h>
using namespace std;

const long long P = 998244353;

const long long INV3 = 332748118, INV6 = 166374059;

// 1 + 4 + 9 + ... + m * m
long long squares(long long m) {
    return m * (m + 1) / 2 % P * ((2 * m + 1) % P) % P * INV3 % P;
}

// the sum of b * d over b, d <= m with b + d > m
long long pieces(long long m) {
    long long side = m * (m + 1) / 2 % P;
    long long low = (m - 1) * m / 2 % P * ((m + 1) * (m + 2) / 2 % P) % P * INV6 % P;
    return (side * side + P - low) % P;
}

// Return the sum of the fineness of all pieces, modulo P.
long long sumOfFineness(long long n) {
    long long a = 0, b = 1, c = 1, d = n, walked = b * d % P;
    while (d > 1) {
        long long k = (n + b) / d, e = k * c - a, f = k * d - b;
        a = c, b = d, c = e, d = f;
        walked = (walked + b * d) % P;
    }
    return walked;
    int size = 1;
    vector<int> mu(size + 1, 1);
    vector<char> composite(size + 1, 0);
    for (int v = 2; v <= size; v++) {
        if (composite[v]) continue;
        for (int j = v; j <= size; j += v) {
            composite[j] = 1;
            mu[j] = -mu[j];
        }
        for (long long j = (long long)v * v; j <= size; j += (long long)v * v) mu[j] = 0;
    }
    vector<long long> small(size + 1, 0);  // small[i]: sum of mu(g) * g * g for g <= i
    for (int g = 1; g <= size; g++) {
        long long square = (long long)g * g % P;
        small[g] = (small[g - 1] + mu[g] * square + P) % P;
    }
    int far = (int)(n / size);
    vector<long long> big(far + 1, 0);  // big[j]: the same sum up to n / j
    for (int j = far; j >= 1; j--) {
        long long x = n / j, s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = (1 + squares(s) * small[s]) % P;
        for (long long b = 1; b <= s; b++) {
            if (mu[b]) value -= mu[b] * (b * b % P * squares(x / b) % P);
        }
        value %= P;
        for (long long i = 2; i <= s; i++) {
            long long rest = j * i <= far ? big[j * i] : small[x / i];
            value -= i * i % P * rest % P;
        }
        big[j] = (value % P + P) % P;
    }
    long long total = 0, before = 0;
    for (long long left = 1; left <= n;) {
        long long m = n / left, right = n / m;
        long long upto = right <= size ? small[right] : big[m];
        total = (total + (upto - before + P) % P * pieces(m)) % P;  // viz: block
        before = upto;
        left = right + 1;
    }
    return total;
}

int main() {
    long long n;
    cin >> n;
    cout << sumOfFineness(n) << '\n';
    return 0;
}
