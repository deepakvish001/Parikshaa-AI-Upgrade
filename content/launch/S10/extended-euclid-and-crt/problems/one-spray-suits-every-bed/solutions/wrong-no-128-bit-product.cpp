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

void walk(int i, long long x, long long period, long long D, const vector<long long>& m,
          const vector<long long>& u, const vector<long long>& v, long long& best) {
    if (i == (int)m.size()) {
        long long shift = (x - D) % period;
        if (shift < 0) shift += period;
        long long day = D + shift;
        if (best < 0 || day < best) best = day;  // viz: better
        return;
    }
    long long g = hcf(period, m[i]);
    long long step = m[i] / g;
    long long inv = inverse(period / g, step);
    for (long long want : {u[i], v[i]}) {
        if ((want - x) % g) continue;
        long long d = (want - x) / g % step;
        if (d < 0) d += step;
        long long t = (long long)((unsigned long long)d * (unsigned long long)inv) % step;
        if (t < 0) t += step;
        walk(i + 1, x + period * t, period * step, D, m, u, v, best);  // viz: merge
    }
}

// bed i allows day d when d % m[i] is u[i] or v[i]. Return the first good day from D, or -1.
long long sprayDay(long long D, const vector<long long>& m, const vector<long long>& u, const vector<long long>& v) {
    long long best = -1;
    walk(0, 0, 1, D, m, u, v, best);
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int T;
    cin >> T;
    while (T--) {
        int k;
        long long D;
        cin >> k >> D;
        vector<long long> m(k), u(k), v(k);
        for (int i = 0; i < k; i++) cin >> m[i] >> u[i] >> v[i];
        cout << sprayDay(D, m, u, v) << '\n';
    }
    return 0;
}
