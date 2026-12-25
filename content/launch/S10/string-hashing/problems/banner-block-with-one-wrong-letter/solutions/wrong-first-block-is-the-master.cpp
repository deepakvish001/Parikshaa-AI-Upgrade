#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MOD = (1ULL << 61) - 1;
u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}
u64 H[200005], PW[200005];
bool same(int a, int b, int k) {
    u64 x = (H[a + k] + MOD - mulm(H[a], PW[k])) % MOD;
    u64 y = (H[b + k] + MOD - mulm(H[b], PW[k])) % MOD;
    return x == y;
}
bool fits(const string& s, int lo, int m, int d) {
    int rest = m - d;
    if (same(lo, lo + d, rest)) return true;
    {
        int bad = 0;
        for (int x = d; x < m && bad < 2; x++) bad += s[lo + x] != s[lo + x % d];
        return bad <= 1;
    }
    int a = 0, b = rest;
    while (a < b) {
        int mid = (a + b + 1) / 2;
        if (same(lo, lo + d, mid)) a = mid;
        else b = mid - 1;
    }
    for (int p : {a, a + d}) {
        if (p >= m) continue;
        if (p >= d && p + d < m && s[lo + p - d] != s[lo + p + d]) continue;
        int from[3] = {0, std::max(p - d + 1, 0), p + 1};
        int to[3] = {std::min(p - d, rest), std::min(p, rest), rest};
        bool good = true;
        for (int i = 0; i < 3; i++)
            if (to[i] > from[i] && !same(lo + from[i], lo + from[i] + d, to[i] - from[i])) good = false;
        if (good) return true;
    }
    return false;
}
vector<int> smallestBlocks(const string& s, const vector<pair<int, int>>& orders) {
    PW[0] = 1;
    for (size_t i = 0; i < s.size(); i++) {
        H[i + 1] = (mulm(H[i], 131542391) + s[i]) % MOD;
        PW[i + 1] = mulm(PW[i], 131542391);
    }
    vector<int> out;
    for (auto [l, r] : orders) {
        int m = r - l + 1;
        vector<int> low, high;
        for (int d = 1; (long long)d * d <= m; d++) {
            if (m % d) continue;
            low.push_back(d);
            if (d * d != m) high.push_back(m / d);
        }
        low.insert(low.end(), high.rbegin(), high.rend());
        for (int d : low) {  // viz: try
            if (d == m || fits(s, l - 1, m, d)) {
                out.push_back(d);  // viz: found
                break;
            }
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string s;
    cin >> n >> q >> s;
    vector<pair<int, int>> orders(q);
    for (auto& o : orders) cin >> o.first >> o.second;
    for (int d : smallestBlocks(s, orders)) cout << d << '\n';
    return 0;
}
