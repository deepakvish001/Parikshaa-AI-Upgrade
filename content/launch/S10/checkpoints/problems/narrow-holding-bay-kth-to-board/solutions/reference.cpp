#include <bits/stdc++.h>
using namespace std;

// Count the boarding orders with passenger x at place k, modulo 1000000007.
long long boardingOrders(int n, int x, int k) {
    const long long M = 1000000007;
    int top = 2 * n;
    vector<long long> fact(top + 1, 1), inv(top + 1, 1);
    for (int i = 1; i <= top; i++) {
        fact[i] = fact[i - 1] * i % M;  // viz: fact
    }
    long long base = fact[top], power = M - 2, result = 1;
    while (power > 0) {
        if (power & 1) result = result * base % M;
        base = base * base % M;
        power >>= 1;
    }
    inv[top] = result;
    for (int i = top; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto choose = [&](int a, int b) -> long long {
        if (b < 0 || b > a) return 0;
        return fact[a] * inv[b] % M * inv[a - b] % M;
    };
    long long total = 0;
    for (int d = max(0, k - 1 - (n - x)); d < min(x, k); d++) {
        long long before = (choose(x - 1 + d, d) - choose(x - 1 + d, d - 1) + M) % M;
        int m = k - 1 - d;
        long long inside = (choose(2 * m, m) - choose(2 * m, m - 1) + M) % M;
        int u = n - x - m;
        int h = x - 1 - d;
        long long after = (choose(2 * u + h, u) - choose(2 * u + h, u - 1) + M) % M;
        total = (total + before * inside % M * after) % M;  // viz: split
    }
    return total;
}

int main() {
    int n, x, k;
    cin >> n >> x >> k;
    cout << boardingOrders(n, x, k) << '\n';
    return 0;
}
