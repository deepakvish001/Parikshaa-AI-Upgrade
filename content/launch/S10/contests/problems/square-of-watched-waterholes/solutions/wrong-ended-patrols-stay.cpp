#include <bits/stdc++.h>
using namespace std;

static const long long MOD = 998244353;
static long long value_[1 << 18], lazy_[1 << 18];
static int size_;

static long long power(long long a, long long e) {
    long long out = 1;
    for (; e; e >>= 1, a = a * a % MOD)
        if (e & 1) out = out * a % MOD;
    return out;
}

static void scale(int count, long long factor) {
    for (int node = size_ + count; node > 1;) {
        if (node & 1) {
            value_[node - 1] = value_[node - 1] * factor % MOD;
            lazy_[node - 1] = lazy_[node - 1] * factor % MOD;
        }
        node >>= 1;
        value_[node] = (value_[2 * node] + value_[2 * node + 1]) % MOD * lazy_[node] % MOD;
    }
}

// patrols holds {l, r, p}. Return the expected grant modulo 998244353.
long long expectedGrant(int n, const vector<array<int, 3>>& patrols) {
    long long hundred = power(100, MOD - 2), keep[100], back[100];
    for (int p = 1; p < 100; p++) {
        keep[p] = (100 - p) * hundred % MOD;
        back[p] = power(keep[p], MOD - 2);
    }
    vector<vector<int>> starts(n + 2);
    vector<vector<pair<int, int>>> ends(n + 2);
    for (auto& a : patrols) {
        starts[a[0]].push_back(a[2]);
        ends[a[1] + 1].push_back({a[0], a[2]});
    }
    size_ = 1;
    while (size_ <= n) size_ *= 2;
    for (int i = 0; i < 2 * size_; i++) value_[i] = 0, lazy_[i] = 1;
    long long alone = 1, single = 0, pairs = 0;
    for (int y = 1; y <= n; y++) {
        long long before = alone;
        for (int p : starts[y]) alone = alone * keep[p] % MOD;
        for (auto& e : ends[y]) alone = alone * back[e.second] % MOD;
        if (y > 1) {
            int node = size_ + y - 2;
            value_[node] = before;
            for (node >>= 1; node; node >>= 1)
                value_[node] = (value_[2 * node] + value_[2 * node + 1]) % MOD * lazy_[node] % MOD;
        }
        for (auto& e : ends[y])
            if (e.first > n) scale(e.first - 1, back[e.second]);
        for (int p : starts[y])
            if (y > 1) scale(y - 1, keep[p]);
        single = (single + alone) % MOD;
        pairs = (pairs + value_[1]) % MOD;  // viz: hole
    }
    long long all = (long long)n * n % MOD;
    return ((all - 2LL * n * single % MOD + single + 2 * pairs) % MOD + MOD) % MOD;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<array<int, 3>> patrols(m);
    for (auto& a : patrols) cin >> a[0] >> a[1] >> a[2];
    cout << expectedGrant(n, patrols) << '\n';
    return 0;
}
