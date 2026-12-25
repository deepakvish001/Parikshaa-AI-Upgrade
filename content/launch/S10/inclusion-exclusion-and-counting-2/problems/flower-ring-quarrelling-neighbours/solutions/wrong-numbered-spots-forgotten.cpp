#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
struct Ring {
    int n;
    vector<pair<int, int>> pairs;
    vector<long long> fact;
    vector<int> degree, boss, size_;
    long long total = 0;

    int root(int x) {
        while (boss[x] != x) x = boss[x];
        return x;
    }

    void walk(int at, int used, int chains) {
        if (at == (int)pairs.size()) {
            long long term = n % MOD * fact[n - used - 1] % MOD * ((1LL << chains) % MOD) % MOD;
            total = (total + (used % 2 ? MOD - term : term)) % MOD;  // viz: leaf
            return;
        }
        walk(at + 1, used, chains);
        auto [u, v] = pairs[at];
        if (degree[u] == 2 || degree[v] == 2) return;
        int a = root(u), b = root(v);
        if (a == b) {
            if (size_[a] == n) total = (total + (n % 2 == 0 ? 2LL * n : MOD - 2LL * n)) % MOD;
            return;
        }
        if (size_[a] < size_[b]) swap(a, b);
        int joined = chains + 1 - (degree[u] > 0) - (degree[v] > 0);
        boss[b] = a;
        size_[a] += size_[b];
        degree[u]++;
        degree[v]++;
        walk(at + 1, used + 1, joined);
        degree[u]--;
        degree[v]--;
        size_[a] -= size_[b];
        boss[b] = b;
    }
};

long long countRings(int n, const vector<pair<int, int>>& pairs) {
    Ring ring;
    ring.n = n;
    ring.pairs = pairs;
    ring.fact.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) ring.fact[i] = ring.fact[i - 1] * i % MOD;
    ring.degree.assign(n + 1, 0);
    ring.size_.assign(n + 1, 1);
    ring.boss.resize(n + 1);
    for (int i = 0; i <= n; i++) ring.boss[i] = i;
    ring.walk(0, 0, 0);
    long long inv = 1, base = n;
    for (long long e = MOD - 2; e > 0; e >>= 1, base = base * base % MOD)
        if (e & 1) inv = inv * base % MOD;
    return pairs.empty() ? ring.total : ring.total * inv % MOD;
}

int main() {
    int n, m;
    cin >> n >> m;
    vector<pair<int, int>> pairs(m);
    for (auto& p : pairs) cin >> p.first >> p.second;
    cout << countRings(n, pairs) << '\n';
    return 0;
}
