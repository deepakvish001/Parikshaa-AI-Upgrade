#include <bits/stdc++.h>
using namespace std;

pair<int, int> longestPlan(int m, const vector<int>& a) {
    const long long mod = 1000000007;
    int size = 1 << m;
    vector<int> cnt(size, 0);
    for (int x : a) cnt[x]++;
    vector<int> lengths((size_t)size * m), totals((size_t)size * m);
    int length = 0;
    long long ways = 0;
    int top = 0;
    long long first = 0;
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
            if (length > top) top = length, first = ways;
        }
        for (int i = 0; i < m; i++) {
            lengths[(size_t)v * m + i] = length;
            totals[(size_t)v * m + i] = ways;
            if (v >> i & 1) take(lengths[(size_t)(v ^ (1 << i)) * m + i], totals[(size_t)(v ^ (1 << i)) * m + i]);
        }
    }
    return {length, (int)first};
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
