#include <bits/stdc++.h>
using namespace std;

// Return the expected number of picks modulo 998244353.
long long expectedPicks(int n, const vector<int>& w, const vector<int>& h) {
    const long long MOD = 998244353;
    vector<pair<int, int>> cut(n);
    for (int i = 0; i < n; i++) cut[i] = {w[i], h[i]};
    sort(cut.rbegin(), cut.rend());
    {
        vector<int> hs(h.begin(), h.end());
        sort(hs.begin(), hs.end());
        hs.erase(unique(hs.begin(), hs.end()), hs.end());
        int m = hs.size();
        vector<int> t(m + 1, 0);
        vector<long long> iv(n + 1, 1);
        for (int x = 2; x <= n; x++) iv[x] = MOD - (MOD / x) * iv[MOD % x] % MOD;
        long long sum = 0;
        for (auto& c : cut) {
            int r = int(hs.end() - lower_bound(hs.begin(), hs.end(), c.second));
            for (int at = r; at <= m; at += at & -at) t[at]++;
            int cover = 0;
            for (int at = r; at > 0; at &= at - 1) cover += t[at];
            sum = (sum + iv[cover]) % MOD;
        }
        return sum;
    }
    vector<int> heights(h.begin(), h.end());
    sort(heights.begin(), heights.end());
    heights.erase(unique(heights.begin(), heights.end()), heights.end());
    int size = heights.size();
    auto rankOf = [&](int y) { return int(heights.end() - lower_bound(heights.begin(), heights.end(), y)); };
    vector<int> tree(size + 1, 0);
    vector<long long> inv(n + 1, 1);
    for (int x = 2; x <= n; x++) inv[x] = MOD - (MOD / x) * inv[MOD % x] % MOD;
    long long total = 0;
    for (int first = 0, last = 0; first < n; first = last) {
        for (; last < n && cut[last].first == cut[first].first; last++)
            for (int at = rankOf(cut[last].second); at <= size; at += at & -at) tree[at]++;
        for (int p = first; p < last; p++) {
            int cover = 0;
            for (int at = rankOf(cut[p].second); at > 0; at &= at - 1) cover += tree[at];
            total = (total + inv[cover]) % MOD;  // viz: add
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> w(n), h(n);
    for (int i = 0; i < n; i++) cin >> w[i] >> h[i];
    cout << expectedPicks(n, w, h) << '\n';
    return 0;
}
