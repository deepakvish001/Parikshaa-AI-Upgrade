#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// Return {number of good starts, smallest good start or 0}.
pair<int, int> blotMatches(const string& proof, const string& line, int k, int w) {
    int n = proof.size(), m = line.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> pw(n + 1, 1), hp(n + 1, 0), hl(m + 1, 0);
    for (int i = 0; i < n; i++) {
        pw[i + 1] = mulmod(pw[i], base);
        hp[i + 1] = (mulmod(hp[i], base) + proof[i]) % MODP;
    }
    for (int i = 0; i < m; i++) hl[i + 1] = (mulmod(hl[i], base) + line[i]) % MODP;
    auto same = [&](int at, int j, int len) {
        u64 a = (hp[at + len] + MODP - mulmod(hp[at], pw[len])) % MODP;
        u64 b = (hl[j + len] + MODP - mulmod(hl[j], pw[len])) % MODP;
        return a == b;
    };
    int total = 0, first = 0;
    for (int i = 0; i + m <= n; i++) {
        long long j = 0;
        int left = k;
        bool good = true;
        while (j < m) {
            int at = i + j;
            if (proof[at] == line[j]) {
                int lo = 1, hi = m - j;
                if (same(at, j, hi)) break;
                hi--;
                while (lo < hi) {
                    int mid = (lo + hi + 1) / 2;
                    if (same(at, j, mid)) lo = mid;
                    else hi = mid - 1;
                }
                j += lo;
            }
            if (left == 0) {
                good = false;
                break;
            }
            left--;  // viz: blot
            j += w;
        }
        if (good) {
            total++;
            if (!first) first = i + 1;  // viz: good
        }
    }
    return {total, first};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m, k, w;
    string proof, line;
    cin >> n >> m >> k >> w >> proof >> line;
    auto [total, first] = blotMatches(proof, line, k, w);
    cout << total << ' ' << first << '\n';
    return 0;
}
