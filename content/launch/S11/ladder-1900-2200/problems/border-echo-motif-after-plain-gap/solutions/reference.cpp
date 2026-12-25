#include <bits/stdc++.h>
using namespace std;

static const unsigned long long MOD = (1ULL << 61) - 1;

static unsigned long long mul(unsigned long long a, unsigned long long b) {
    __uint128_t z = (__uint128_t)a * b;
    unsigned long long r = (unsigned long long)(z & MOD) + (unsigned long long)(z >> 61);
    return r >= MOD ? r - MOD : r;
}

static vector<unsigned long long> power;

static vector<unsigned long long> prefix(const string& s) {
    vector<unsigned long long> h(s.size() + 1, 0);
    for (size_t i = 0; i < s.size(); i++) h[i + 1] = (mul(h[i], 1000003) + s[i]) % MOD;
    return h;
}

static int matching(const vector<unsigned long long>& h, int a, int b, int cap) {
    int low = 0, high = cap;
    while (low < high) {
        int mid = (low + high + 1) / 2;
        unsigned long long x = (h[a + mid] + MOD - mul(h[a], power[mid])) % MOD;
        unsigned long long y = (h[b + mid] + MOD - mul(h[b], power[mid])) % MOD;
        if (x == y) low = mid;
        else high = mid - 1;
    }
    return low;
}
long long countEchoes(const string& s, int g) {
    int n = s.size();
    string back(s.rbegin(), s.rend());
    power.assign(n + 1, 1);
    for (int i = 1; i <= n; i++) power[i] = mul(power[i - 1], 1000003);
    auto fh = prefix(s), bh = prefix(back);
    long long total = 0;
    for (int size = 1; size <= (n - g) / 2; size++) {
        int d = size + g;
        for (int p = 0; p < n - d; p += size) {
            int fcap = min(size, n - d - p);
            int f1 = matching(fh, p, p + d, fcap);
            int f2 = f1 == fcap ? f1 : f1 + 1 + matching(fh, p + f1 + 1, p + d + f1 + 1, fcap - f1 - 1);
            int bcap = min(p, size - 1);
            int a = n - p, b = n - p - d;
            int b1 = matching(bh, a, b, bcap);
            int b2 = b1 == bcap ? b1 : b1 + 1 + matching(bh, a + b1 + 1, b + b1 + 1, bcap - b1 - 1);
            int found = max(0, b1 - max(0, size - f2) + 1);
            found += max(0, b2 - max(b1 + 1, size - f1) + 1);
            total += found;  // viz: mark
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, g;
    string s;
    cin >> n >> g >> s;
    cout << countEchoes(s, g) << '\n';
    return 0;
}
