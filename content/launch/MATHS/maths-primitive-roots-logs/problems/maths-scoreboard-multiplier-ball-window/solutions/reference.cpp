#include <bits/stdc++.h>
using namespace std;

// smallest k >= 1 with a^k = b (mod m), or -1
long long firstExponent(long long a, long long b, long long m) {
    long long n = (long long)sqrtl((long double)m) + 1;
    unordered_map<long long, long long> table;
    table.reserve(2 * n);
    long long x = b, step = 1;
    for (long long j = 0; j < n; j++) {
        table[x] = j;
        x = x * a % m;
        step = step * a % m;
    }
    x = 1;
    for (long long i = 1; i <= n; i++) {
        x = x * step % m;
        auto it = table.find(x);
        if (it != table.end()) return i * n - it->second;
    }
    return -1;
}

// Return {count of balls in low..high showing b, first such ball or -1}.
pair<long long, long long> ballWindow(long long a, long long b, long long m, long long low, long long high) {
    long long k = b == 1 ? 0 : firstExponent(a, b, m);
    if (k < 0) return {0, -1};
    long long period = firstExponent(a, 1, m);
    if (k < low) k += (low - k + period - 1) / period * period;
    if (k > high) return {0, -1};
    return {(high - k) / period + 1, k};  // viz: done
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        long long a, b, m, low, high;
        cin >> a >> b >> m >> low >> high;
        auto [total, first] = ballWindow(a, b, m, low, high);
        cout << total << ' ' << first << '\n';
    }
    return 0;
}
