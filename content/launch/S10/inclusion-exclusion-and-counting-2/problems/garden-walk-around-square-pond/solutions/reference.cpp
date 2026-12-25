#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;

long long countWalks(int n, int m, int x1, int y1, int x2, int y2) {
    if (x1 == 0 && y1 == 0) return 0;
    int top = n + m;
    vector<long long> fact(top + 1, 1), inverse(top + 1, 1);
    for (int i = 1; i <= top; i++) fact[i] = fact[i - 1] * i % MOD;
    long long result = 1, base = fact[top];
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) result = result * base % MOD;
    inverse[top] = result;
    for (int i = top; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;
    auto walks = [&](int dx, int dy) {
        return fact[dx + dy] * inverse[dx] % MOD * inverse[dy] % MOD;
    };
    long long total = walks(n, m);
    if (x1 > 0)
        for (int y = y1; y <= y2; y++)
            total = (total + MOD - walks(x1 - 1, y) * walks(n - x1, m - y) % MOD) % MOD;  // viz: west
    if (y1 > 0)
        for (int x = x1; x <= x2; x++)
            total = (total + MOD - walks(x, y1 - 1) * walks(n - x, m - y1) % MOD) % MOD;  // viz: south
    return total;
}

int main() {
    int n, m, x1, y1, x2, y2;
    cin >> n >> m >> x1 >> y1 >> x2 >> y2;
    cout << countWalks(n, m, x1, y1, x2, y2) << '\n';
    return 0;
}
