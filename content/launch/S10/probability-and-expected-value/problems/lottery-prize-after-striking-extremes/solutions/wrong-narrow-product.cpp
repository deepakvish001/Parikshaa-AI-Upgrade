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
    for (int below = 1; below < n; below++) {
        int above = n - below;
        long long fewBelow = (choose(above, k) + below * choose(above, k - 1)) % M;
        long long fewAbove = (choose(below, k) + above * choose(below, k - 1)) % M;
        long long good = (total - fewBelow - fewAbove + 2 * M) % M;  // viz: count
        answer = (answer + (unsigned)(a[below] - a[below - 1]) * (unsigned)good) % M;  // viz: add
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
