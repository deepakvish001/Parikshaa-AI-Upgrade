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

void walk(int start, int size, long long x, __int128 period, long long L, long long R,
          const vector<long long>& p, const vector<long long>& r, vector<__int128>& sums) {
    if (period > R) {
        if (x >= L && x <= R) sums[size] += 1;
    } else {
        long long P = (long long)period;
        long long upto = x <= R ? (R - x) / P + 1 : 0;
        long long below = x < L ? (L - 1 - x) / P + 1 : 0;
        sums[size] += upto - below;  // viz: add
    }
    for (int i = start; i < (int)p.size(); i++) {
        if (period > R) {
            if (x % p[i] == r[i]) walk(i + 1, size + 1, x, period, L, R, p, r, sums);
            continue;
        }
        long long P = (long long)period;
        long long g = hcf(P, p[i]);
        if ((r[i] - x) % g) continue;
        long long step = p[i] / g;
        long long d = (r[i] - x) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((__int128)d * inverse(P / g, step) % step);
        __int128 next = x + period * t;
        __int128 wide = period * p[i];
        if (wide > ((__int128)1 << 62)) wide = (__int128)1 << 62;
        if (next <= R) walk(i + 1, size + 1, (long long)next, wide, L, R, p, r, sums);
    }
}

// bell i rings at x when x % p[i] == r[i]. Count the x in [L, R] with exactly t ringing bells.
long long exactMinutes(int t, long long L, long long R, const vector<long long>& p, const vector<long long>& r) {
    int k = p.size();
    vector<__int128> sums(k + 1, 0);
    walk(0, 0, 0, 1, L, R, p, r, sums);
    __int128 total = 0, ways = 1;
    for (int j = t; j <= k; j++) {
        total += ((j - t) % 2 ? -ways : ways) * sums[j];  // viz: fix
        ways = ways * (j + 1) / (j + 1 - t);
    }
    return (long long)total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        int k, t;
        long long L, R;
        cin >> k >> t >> L >> R;
        vector<long long> p(k), r(k);
        for (int i = 0; i < k; i++) cin >> p[i] >> r[i];
        cout << exactMinutes(t, L, R, p, r) << '\n';
    }
    return 0;
}
