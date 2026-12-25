#include <bits/stdc++.h>
using namespace std;

long long powMod(long long b, long long e, long long m) {
    long long r = 1 % m;
    for (; e; e >>= 1, b = b * b % m)
        if (e & 1) r = r * b % m;
    return r;
}

// Smallest t >= 1 with x * a^t = y (mod m) for x on the pure loop, or 0 if there is none.
long long firstStep(long long m, long long a, long long x, long long y) {
    long long block = (long long)sqrt((double)m) + 1;
    unordered_map<long long, long long> table;
    table.reserve(2 * block);
    long long value = y;
    for (long long j = 0; j < block; j++) {
        table[value] = j;
        value = value * a % m;
    }
    long long jump = powMod(a, block, m);
    value = x;
    for (long long i = 1; i <= block; i++) {
        value = value * jump % m;
        auto it = table.find(value);
        if (it != table.end()) {
            long long t = i * block - it->second;
            return x * powMod(a, t, m) % m == y ? t : 0;
        }
    }
    return 0;
}

// Return how many minutes in 1..N the counter shows b.
long long countShows(long long m, long long a, long long b, long long N) {
    long long x = 1 % m, total = 0;
    for (long long i = 0; i < min(N, 30LL); i++) {
        x = x * a % m;
        total += x == b;  // viz: walk
    }
    long long left = N - 30;
    if (left <= 0) return total;
    long long t = firstStep(m, a, x, b);
    if (t && t <= left) {
        long long length = firstStep(m, a, x, x);
        total += (left - t) / length + 1;
    }
    return total;
}

int main() {
    long long m, a, b, N;
    cin >> m >> a >> b >> N;
    cout << countShows(m, a, b, N) << '\n';
    return 0;
}
