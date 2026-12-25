#include <bits/stdc++.h>
using namespace std;

typedef unsigned long long u64;
const u64 MODP = (1ULL << 61) - 1;
u64 mulmod(u64 a, u64 b) {
    __uint128_t r = (__uint128_t)a * b;
    u64 x = (u64)(r & MODP) + (u64)(r >> 61);
    return x >= MODP ? x - MODP : x;
}

// Return {L, start} of the first echo of the largest half, or {0, 0}.
pair<int, int> longestEcho(const string& text) {
    int n = text.size();
    mt19937_64 rng(chrono::steady_clock::now().time_since_epoch().count());
    u64 base = rng() % (MODP - 1000) + 500;
    vector<u64> h(n + 1, 0), pw(n + 1, 1);
    for (int i = 0; i < n; i++) {
        h[i + 1] = (mulmod(h[i], base) + text[i]) % MODP;
        pw[i + 1] = mulmod(pw[i], base);
    }
    auto same = [&](int x, int y, int len) {
        return (h[x + len] + MODP - mulmod(h[x], pw[len])) % MODP == (h[y + len] + MODP - mulmod(h[y], pw[len])) % MODP;
    };
    auto ahead = [&](int x, int y, int cap) {
        if (cap <= 0 || text[x] != text[y]) return 0;
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (same(x, y, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    };
    auto behind = [&](int x, int y, int cap) {
        if (cap <= 0 || text[x - 1] != text[y - 1]) return 0;
        int lo = 1, hi = cap;
        while (lo < hi) {
            int mid = (lo + hi + 1) / 2;
            if (same(x - mid, y - mid, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    };
    for (int half = n / 2; half >= 1; half--) {
        for (int x = 0; x < n - half; x += half) {
            int y = x + half;
            int right = min(half, n - y), left = min(half, x);
            int f0 = ahead(x, y, right);  // viz: front
            int f1 = f0 == right ? f0 : f0 + 1 + ahead(x + f0 + 1, y + f0 + 1, right - f0 - 1);
            int b0 = behind(x, y, left);
            int b1 = b0 == left ? b0 : b0 + 1 + behind(x - b0 - 1, y - b0 - 1, left - b0 - 1);  // viz: back
            int best = -1;
            int d = min(b0, half - 1);
            if (d >= half - f1) best = d;
            d = min(b1, half - 1);
            if (d >= half - f0 && d > best) best = d;
            if (best >= 0) return {half, x - best + 1};
        }
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string text;
    cin >> n >> text;
    auto [half, start] = longestEcho(text);
    cout << half << ' ' << start << '\n';
    return 0;
}
