#include <bits/stdc++.h>
using namespace std;

const long long M = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e; e >>= 1, b = b * b % M)
        if (e & 1) r = r * b % M;
    return r;
}

int expectedPrize(int k, vector<int> a) {
    int n = a.size();
    sort(a.begin(), a.end());
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto choose = [&](int x, int y) -> long long {
        return y >= 0 && y <= x ? fact[x] * inv[y] % M * inv[x - y] % M : 0;
    };
    long long total = choose(n, k), answer = 0;
    for (int i = 1; i < n; i++)
        for (int j = i + 1; j < n - 1; j++) {
            long long ways = (long long)i * (n - 1 - j) % M * choose(j - i - 1, k - 4) % M;
            answer = (answer + (a[j] - a[i]) * ways) % M;
        }
    return (int)(answer * power(total, M - 2) % M);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    cout << expectedPrize(k, a) << '\n';
    return 0;
}
