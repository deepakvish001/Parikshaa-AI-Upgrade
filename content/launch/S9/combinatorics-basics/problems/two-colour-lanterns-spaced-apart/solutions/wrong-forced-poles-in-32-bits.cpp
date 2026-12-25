#include <bits/stdc++.h>
using namespace std;

long long countRows(int n, int r, int y, int p, int q) {
    const long long M = 1000000007;
    int size = n + r + y + 1;
    vector<long long> fact(size, 1), inv(size, 1);
    for (int i = 1; i < size; i++) fact[i] = fact[i - 1] * i % M;
    long long b = fact[size - 1], e = M - 2, last = 1;
    for (; e > 0; e >>= 1, b = b * b % M)
        if (e & 1) last = last * b % M;
    inv[size - 1] = last;
    for (int i = size - 1; i > 0; i--) inv[i - 1] = inv[i] * i % M;
    auto pick = [&](int a, int c) { return fact[a] * inv[c] % M * inv[a - c] % M; };
    auto cuts = [&](int items, int blocks) -> long long {
        if (items == 0 || blocks == 0) return items == blocks;
        if (blocks > items) return 0;
        return pick(items - 1, blocks - 1);
    };
    long long total = 0;
    for (int x = 0; x <= r; x++) {
        for (int z = max(0, x - 1); z <= min(y, x + 1); z++) {
            long long free = n - r - y - (int)((unsigned)(r - x) * (unsigned)p) - (int)((unsigned)(y - z) * (unsigned)q);  // viz: blocks
            if (free >= 0) {
                long long orders = (x == z && x > 0) ? 2 : 1;
                long long words = orders * cuts(r, x) % M * cuts(y, z) % M;
                total = (total + words * pick(free + r + y, r + y)) % M;  // viz: blocks
            }
        }
    }
    return total;
}

int main() {
    int n, r, y, p, q;
    cin >> n >> r >> y >> p >> q;
    cout << countRows(n, r, y, p, q) << '\n';
    return 0;
}
