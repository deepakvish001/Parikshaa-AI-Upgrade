#include <bits/stdc++.h>
using namespace std;

// all x, y >= 1 with p * x + q * y <= m: add (a * i + b) / c over 0 <= i < k
long long pairs(long long m, long long p, long long q) {
    long long k = m / p, found = 0;
    if (k == 0) return 0;
    long long a = p, b = m - p * k, c = q;
    while (true) {
        if (a >= c) {
            found += (int)((unsigned)k * (unsigned)(k - 1)) / 2 * (a / c);
            a %= c;
        }
        if (b >= c) {
            found += k * (b / c);
            b %= c;
        }
        long long last = a * k + b;
        if (last < c) return found;
        k = last / c;
        b = last % c;
        swap(a, c);
    }
}

// Return the number of different ratios x : y with p * x + q * y <= n.
long long countRatios(long long n, long long p, long long q) {
    int size = (int)min(n, (long long)pow((double)n, 2.0 / 3) + 1);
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
    vector<int> small(size + 1, 0);
    for (int i = 1; i <= size; i++) small[i] = small[i - 1] + mu[i];
    int far = (int)(n / size);
    vector<long long> big(far + 1, 0);  // big[j] = mu(1) + ... + mu(n / j)
    for (int j = far; j >= 1; j--) {
        long long x = n / j;
        long long s = (long long)sqrt((double)x);
        while (s * s > x) s--;
        while ((s + 1) * (s + 1) <= x) s++;
        long long value = 1 + s * small[s];
        for (long long v = 1; v <= s; v++) value -= mu[v] * (x / v);
        for (long long i = 2; i <= s; i++) value -= j * i <= far ? big[j * i] : small[x / i];
        big[j] = value;
    }
    long long limit = n / (p + q), total = 0, before = 0;
    for (long long left = 1; left <= limit;) {
        long long m = n / left, right = n / m;
        long long upto = right <= size ? small[right] : big[m];
        total += (upto - before) * pairs(m, p, q);  // viz: block
        before = upto;
        left = right + 1;
    }
    return total;
}

int main() {
    long long n, p, q;
    cin >> n >> p >> q;
    cout << countRatios(n, p, q) << '\n';
    return 0;
}
