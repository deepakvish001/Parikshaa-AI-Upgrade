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

// clue i: the day leaves remainder r[i] when divided by p[i]. Return {first, second}.
pair<long long, long long> castingDay(long long N, const vector<long long>& p, const vector<long long>& r) {
    long long rem = 0, mod = 1, day = 0, only = 0;
    for (int k = 1; k <= (int)p.size(); k++) {
        long long q = p[k - 1], s = r[k - 1];
        if (only) {
            if (day % q != s) return {-1, k};  // viz: check
            continue;
        }
        long long g = hcf(mod, q);
        if ((s - rem) % g) return {-1, k};
        long long step = q / g;
        long long d = (s - rem) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((__int128)d * inverse(mod / g, step) % step);
        if (step > N / mod) {
            long long x = (long long)((unsigned long long)rem + (unsigned long long)mod * (unsigned long long)t);
            if (x < 1 || x > N) return {-1, k};
            day = (long long)x;
            only = k;
            continue;
        }
        rem += mod * t;  // viz: merge
        mod *= step;
        long long left = rem ? (N - rem) / mod + 1 : N / mod;
        if (left == 1) {
            day = rem ? rem : mod;
            only = k;
        }
    }
    if (only) return {only, day};
    return {0, rem ? (N - rem) / mod + 1 : N / mod};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long N;
    int n;
    cin >> N >> n;
    vector<long long> p(n), r(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> r[i];
    auto [first, second] = castingDay(N, p, r);
    cout << first << ' ' << second << '\n';
    return 0;
}
