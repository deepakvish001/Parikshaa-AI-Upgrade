#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// queries[i] = {a, b, m}. Return one answer for each query.
vector<int> missedLetter(const string& page, const vector<array<int, 3>>& queries) {
    int n = page.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> h(n + 1, 0), pw(n + 1, 1);
    for (int i = 0; i < n; i++) {
        h[i + 1] = (mulmod(h[i], base) + page[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    auto get = [&](int from, int len) { return (h[from + len] + MODP - mulmod(h[from], pw[len])) % MODP; };
    vector<int> res;
    for (auto [a, b, m] : queries) {
        int x = a - 1, y = b - 1;
        int lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (get(x, mid) == get(y, mid)) lo = mid;
            else hi = mid - 1;
        }
        int p = lo;  // viz: front
        lo = 0, hi = m;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (get(x + m + 1 - mid, mid) == get(y + m - mid, mid)) lo = mid;
            else hi = mid - 1;
        }
        int t = lo;  // viz: back
        res.push_back(max(0, p + t - m + 1));  // viz: count
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    string page;
    cin >> n >> q >> page;
    vector<array<int, 3>> queries(q);
    for (auto& e : queries) cin >> e[0] >> e[1] >> e[2];
    for (int v : missedLetter(page, queries)) cout << v << '\n';
    return 0;
}
