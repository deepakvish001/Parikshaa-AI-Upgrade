#include <bits/stdc++.h>
using namespace std;

const long long M = 1000000007LL;
long long power(long long b, long long e) {
    long long r = 1;
    while (e) {
        if (e & 1) r = r * b % M;
        b = b * b % M;
        e >>= 1;
    }
    return r;
}

// l holds the n minimum amounts. Return the number of ways modulo 1000000007.
long long rotiPlans(int n, int S, int c, const vector<int>& l) {
    long long left = S;
    for (int v : l) left -= v;
    if (left < 0 || left > (long long)n * c) return 0;
    int size = n + (int)left + 1;
    vector<long long> fact(size, 1), inv(size, 1);
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    inv[size - 1] = power(fact[size - 1], M - 2);
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto choose = [&](long long a, long long b) { return fact[a] * inv[b] % M * inv[a - b] % M; };
    long long total = 0;
    long long top = min((long long)n, left / (c + 1LL));
    for (long long j = 0; j <= top; j++) {
        long long rest = left - j * (c + 1LL);
        long long term = choose(n, j) * choose(rest + n - 1, n - 1) % M;
        total = (total + (j % 2 ? M - term : term)) % M;  // viz: term
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, S, c;
    cin >> n >> S >> c;
    vector<int> l(n);
    for (int& v : l) cin >> v;
    cout << rotiPlans(n, S, c, l) << '\n';
    return 0;
}
