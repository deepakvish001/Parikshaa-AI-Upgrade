#include <bits/stdc++.h>
using namespace std;

// smallest x >= 1 with a^x = b (mod m), for a coprime to m, or -1
long long firstLog(long long a, long long b, long long m) {
    long long s = 1;
    while (s * s <= m) s++;
    unordered_map<long long, long long> table;
    table.reserve(s * 2);
    long long value = b % m;
    for (long long j = 0; j < s; j++) {
        table[value] = j;
        value = value * a % m;
    }
    long long step = 1;
    for (long long j = 0; j < s; j++) step = step * a % m;
    long long cur = 1 % m;
    for (long long i = 1; i <= s; i++) {
        cur = cur * step % m;
        auto it = table.find(cur);
        if (it != table.end()) return i * s - it->second;
    }
    return -1;
}

long long countNights(long long a, long long b, long long m, long long L, long long R) {
    long long total = 0, x = 1 % m;
    for (long long n = 0; n <= std::min(R, 31LL); n++) {
        if (n >= L && x == b) total++;  // viz: early
        x = x * a % m;
    }
    long long lo = std::max(L, 32LL);
    if (lo > R) return total;
    long long m2 = m, g = std::__gcd(m2, a);
    while (g > 1) {
        m2 /= g;
        g = std::__gcd(m2, a);
    }
    if (b % (m / m2)) return total;
    long long start = 0, period = 1;
    if (m2 > 1) {
        period = 1;
        for (long long v = a % m2; v != 1; v = v * (a % m2) % m2) period++;
        long long target = b % m2;
        start = target == 1 ? 0 : firstLog(a % m2, target, m2);
    }
    if (start < 0) return total;
    long long first = lo + ((start - lo) % period + period) % period;
    if (first <= R) total += (R - first) / period + 1;
    return total;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b, m, L, R;
        cin >> a >> b >> m >> L >> R;
        cout << countNights(a, b, m, L, R) << '\n';
    }
    return 0;
}
