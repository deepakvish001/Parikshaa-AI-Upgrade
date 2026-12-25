#include <bits/stdc++.h>
using namespace std;

long long power_mod(long long x, long long e, long long p) {
    long long r = 1;
    while (e > 0) {
        if (e & 1) r = r * x % p;
        x = x * x % p;
        e >>= 1;
    }
    return r;
}

// return the number of seconds t < T at which the dish is on a watched direction
long long countAlerts(long long p, long long a, long long b, long long x0, long long T, const vector<int>& watched) {
    unordered_set<long long> marks(watched.begin(), watched.end());
    if (a == 0) return (long long)marks.count(x0) + (T - 1) * (long long)marks.count(b);
    if (a == 1) {
        if (b == 0) return T * (long long)marks.count(x0);
        long long inverse = power_mod(b, p - 2, p), total = 0;
        for (long long y : watched) {
            long long first = (y - x0 + p) % p * inverse % p;
            if (first < T) total += (T - 1 - first) / p + 1;
        }
        return total;
    }
    long long fixed_point = b * power_mod((1 - a + p) % p, p - 2, p) % p;
    long long start = (x0 - fixed_point + p) % p;
    if (start == 0) return T * (long long)marks.count(x0);
    long long period = p - 1, rest = p - 1;
    for (long long q = 2; rest > 1; q++) {
        if (q * q > rest) q = rest;
        if (rest % q == 0) {
            while (rest % q == 0) rest /= q;
            while (period % q == 0 && power_mod(a, period / q, p) == 1) period /= q;
        }
    }
    long long block = min(period, (long long)sqrtl((long double)period * watched.size()) + 1);
    unordered_map<long long, int> table;
    table.reserve(block * 2);
    long long power = 1;
    for (long long j = 0; j < block; j++) {
        table[power] = j;  // viz: store
        power = power * a % p;
    }
    long long jump = power_mod(power, p - 2, p), scale = power_mod(start, p - 2, p);
    long long jumps = (period + block - 1) / block, total = 0;
    for (long long y : watched) {
        long long value = (y - fixed_point + p) % p * scale % p;
        for (long long i = 0; i < jumps; i++) {
            auto it = table.find(value);
            if (it != table.end()) {
                long long first = i * block + it->second;
                if (first < T) total += (int)((T - 1 - first) / period) + 1;  // viz: hit
                break;
            }
            value = value * jump % p;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, a, b, x0, T;
    int k;
    cin >> p >> a >> b >> x0 >> T >> k;
    vector<int> watched(k);
    for (int& v : watched) cin >> v;
    cout << countAlerts(p, a, b, x0, T, watched) << '\n';
    return 0;
}
