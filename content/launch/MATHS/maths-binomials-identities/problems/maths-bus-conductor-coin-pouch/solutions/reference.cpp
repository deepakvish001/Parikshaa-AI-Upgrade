#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

long long countQueues(int a, int b, int c, int d) {
    if (c + a - b < 0 || c + a - b > d) return 0;
    int n = a + b;
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    int period = d + 2;
    long long total = 0;
    for (int j = a % period; j <= n; j += period)
        total = (total + fact[n] * inv[j] % M * inv[n - j]) % M;  // viz: plus
    for (int j = ((b - c - 1) % period + period) % period; j <= n; j += period)
        total = (total - fact[n] * inv[j] % M * inv[n - j] % M + M) % M;  // viz: minus
    return total;
}

int main() {
    int a, b, c, d;
    cin >> a >> b >> c >> d;
    cout << countQueues(a, b, c, d) << '\n';
    return 0;
}
