#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MOD = (1ULL << 61) - 1, BASE = 131542391;
u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}
vector<u64> windows(const string& s, int w) {
    int n = s.size();
    vector<u64> h(n + w + 1, 0), out(n);
    u64 top = 1;
    for (int i = 0; i < n + w; i++) h[i + 1] = (mulm(h[i], BASE) + s[i % n]) % MOD;
    for (int i = 0; i < w; i++) top = mulm(top, BASE);
    for (int i = 0; i < n; i++) out[i] = (h[i + w] + MOD - mulm(h[i], top)) % MOD;
    return out;
}
long long inverseOf(long long a, long long mod) {
    long long r0 = mod, r1 = a % mod, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1;
        std::swap(r0 -= q * r1, r1);
        std::swap(t0 -= q * t1, t1);
    }
    return (t0 % mod + mod) % mod;
}
long long firstMatch(const string& a, const string& b, int w) {
    long long n = a.size(), m = b.size(), g = std::__gcd(n, m);
    long long step = m / g, inverse = inverseOf(n / g, step);
    vector<u64> ha = windows(a, w), hb = windows(b, w);
    vector<pair<pair<u64, int>, long long>> keys(m);
    for (int j = 0; j < m; j++) keys[j] = {{hb[j], (int)(j % g)}, j / g * inverse % step};
    sort(keys.begin(), keys.end());
    long long best = -1;
    for (int i = 0; i < n; i++) {
        pair<u64, int> group = {ha[i], (int)(i % g)};
        long long u = i / g * inverse % step;
        auto it = lower_bound(keys.begin(), keys.end(), make_pair(group, u));  // viz: near
        if (it == keys.end() || it->first != group) {
            it = lower_bound(keys.begin(), keys.end(), make_pair(group, 0LL));
            if (it == keys.end() || it->first != group) continue;
        }
        long long t = (int)(i + n * ((it->second - u + step) % step));
        if (best < 0 || t < best) {
            best = t;  // viz: better
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, w;
    string a, b;
    cin >> n >> m >> w >> a >> b;
    cout << firstMatch(a, b, w) << '\n';
    return 0;
}
