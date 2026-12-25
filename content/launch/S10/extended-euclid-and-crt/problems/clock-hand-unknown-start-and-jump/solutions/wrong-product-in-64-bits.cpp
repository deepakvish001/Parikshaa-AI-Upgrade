#include <bits/stdc++.h>
using namespace std;

long long hcf(long long a, long long b) {
    while (b) {
        long long x = a % b;
        a = b;
        b = x;
    }
    return a;
}

long long inverse(long long a, long long m) {
    long long r0 = m, r1 = a % m, t0 = 0, t1 = 1;
    while (r1) {
        long long q = r0 / r1, x = r0 - q * r1;
        r0 = r1;
        r1 = x;
        x = t0 - q * t1;
        t0 = t1;
        t1 = x;
    }
    return t0 < 0 ? t0 + m : t0;
}

long long times(long long a, long long b, long long m) {
    long long r = (long long)((unsigned long long)a * (unsigned long long)b) % m;
    return r < 0 ? r + m : r;
}

// after k[i] ticks the hand is on v[i]. Return {number of pairs (s, a), smallest s} or {0, -1}.
pair<long long, long long> settings(long long m, const vector<long long>& k, const vector<long long>& v) {
    long long x = 0, L = 1;
    for (size_t i = 0; i < k.size(); i++) {
        long long d = (k[i] % m - k[0] % m + m) % m;
        long long e = (v[i] - v[0] + m) % m;
        long long g = hcf(d, m);
        if (e % g) return {0, -1};
        long long q = m / g;
        long long want = times(e / g % q, inverse(d / g, q), q);
        long long common = hcf(L, q);
        if ((want - x) % common) return {0, -1};
        long long step = q / common;
        long long diff = (want - x) / common % step;
        if (diff < 0) diff += step;
        x += L * times(diff, inverse(L / common, step), step);
        L *= step;  // viz: join
    }
    long long first = k[0] % m;
    long long start = (v[0] - times(x, first, m) + m) % m;
    long long spread = hcf(times(L, first, m), m);
    return {m / L, start % spread};  // viz: done
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long m;
    int n;
    cin >> m >> n;
    vector<long long> k(n), v(n);
    for (int i = 0; i < n; i++) cin >> k[i] >> v[i];
    auto [count, start] = settings(m, k, v);
    cout << count << ' ' << start << '\n';
    return 0;
}
