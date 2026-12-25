#include <bits/stdc++.h>
using namespace std;

long long power_mod(long long b, long long e, long long p) {
    long long r = 1 % p;
    for (b %= p; e; e >>= 1, b = b * b % p)
        if (e & 1) r = r * b % p;
    return r;
}

// a holds the k multipliers of the tape. Return the first second showing b, or -1.
long long firstSecond(long long p, int k, long long b, const vector<long long>& a) {
    long long turn = 1, target = b;
    vector<long long> row(k);
    for (int r = 0; r < k; r++) {
        row[r] = target;
        turn = turn * a[r] % p;
        target = target * power_mod(a[r], p - 2, p) % p;
    }
    long long m = (long long)sqrt((double)(p / k)) + 1;
    long long back = power_mod(turn, p - 2, p);
    const unsigned mask = (1u << 23) - 1;
    vector<int> key(mask + 1, 0), where(mask + 1, 0);
    int offset = 0;
    for (long long j = 0; j < m; j++) {
        for (int r = 0; r < k; r++, offset++) {
            int v = (int)row[r];
            unsigned h = ((unsigned)v * 2654435761u) >> 9;
            while (key[h] && key[h] != v) h = (h + 1) & mask;
            if (!key[h]) {
                key[h] = v;
                where[h] = offset;  // viz: put
            }
            row[r] = row[r] * back % p;
        }
    }
    long long step = power_mod(turn, m, p), big = 1;
    for (long long i = 0; i <= (p - 1) / m + 1; i++) {
        unsigned h = ((unsigned)big * 2654435761u) >> 9;
        while (key[h] && key[h] != (int)big) h = (h + 1) & mask;
        if (key[h]) return i * m * k + where[h];  // viz: hit
        big = big * step % p;
    }
    return -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long p, b;
    int k;
    cin >> p >> k >> b;
    vector<long long> a(k);
    for (auto& v : a) cin >> v;
    cout << firstSecond(p, k, b, a) << '\n';
    return 0;
}
