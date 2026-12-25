#include <bits/stdc++.h>
using namespace std;

pair<int, int> longestPlan(int m, const vector<int>& a) {
    const long long mod = 1000000007;
    int size = 1 << m;
    vector<int> cnt(size, 0);
    for (int x : a) cnt[x]++;
    vector<int> L(size, 0), W(size, 0);
    int best = 0;
    long long sum = 0;
    for (int v = 0; v < size; v++) {
        if (!cnt[v]) continue;
        int l = 0;
        long long w = 0;
        for (int i = 0; i < m; i++) {
            if (!(v >> i & 1)) continue;
            int u = v ^ (1 << i);
            if (L[u] > l) l = L[u], w = W[u];
            else if (L[u] == l) w = (w + W[u]) % mod;
        }
        W[v] = (l ? w : 1) * cnt[v] % mod;
        L[v] = l + 1;
        if (L[v] > best) best = L[v], sum = W[v];
        else if (L[v] == best) sum = (sum + W[v]) % mod;
    }
    return {best, (int)sum};
    vector<int> lengths((size_t)size * m), totals((size_t)size * m);
    int length = 0;
    long long ways = 0;
    auto take = [&](int other, long long w) {
        if (other > length) {
            length = other;
            ways = w;
        } else if (other == length) {
            ways = (ways + w) % mod;
        }
    };
    for (int v = 0; v < size; v++) {
        length = 0;
        ways = 0;
        if (cnt[v]) {
            for (int i = 0; i < m; i++)
                if (v >> i & 1) take(lengths[(size_t)(v ^ (1 << i)) * m + i], totals[(size_t)(v ^ (1 << i)) * m + i]);
            ways = (length ? ways : 1) * cnt[v] % mod;  // viz: end
            length++;
        }
        for (int i = 0; i < m; i++) {
            lengths[(size_t)v * m + i] = length;
            totals[(size_t)v * m + i] = ways;
            if (v >> i & 1) take(lengths[(size_t)(v ^ (1 << i)) * m + i], totals[(size_t)(v ^ (1 << i)) * m + i]);
        }
    }
    return {length, (int)ways};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [length, ways] = longestPlan(m, a);
    cout << length << ' ' << ways << '\n';
    return 0;
}
