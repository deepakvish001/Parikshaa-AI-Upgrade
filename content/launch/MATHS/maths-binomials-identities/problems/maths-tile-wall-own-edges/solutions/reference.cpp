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

// left[i] and right[i] are the edge numbers of row i (index 0 is 0).
long long wallTile(int n, int k, const vector<int>& left, const vector<int>& right) {
    if (k == 0) return left[n];
    if (k == n) return right[n];
    vector<long long> fact(n + 1, 1), inv(n + 1, 1);
    for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % M;
    inv[n] = power(fact[n], M - 2);
    for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto choose = [&](int a, int b) -> long long {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    };
    long long total = 0;
    for (int i = 1; i < n; i++) {
        total = (total + left[i] * choose(n - i - 1, k - 1) + right[i] * choose(n - i - 1, k - i)) % M;  // viz: add
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> left[i];
    for (int i = 1; i <= n; i++) cin >> right[i];
    cout << wallTile(n, k, left, right) << '\n';
    return 0;
}
