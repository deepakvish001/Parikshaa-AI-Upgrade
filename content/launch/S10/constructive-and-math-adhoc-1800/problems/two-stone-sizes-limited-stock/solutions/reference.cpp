#include <bits/stdc++.h>
using namespace std;

static long long mod(long long x, long long m) { return (x % m + m) % m; }

static long long floorDiv(long long x, long long m) { return (x - mod(x, m)) / m; }

static long long inverse(long long x, long long m) {
    long long old = x % m, cur = m, u = 1, v = 0;
    while (cur) {
        long long q = old / cur, t = old - q * cur;
        old = cur, cur = t;
        t = u - q * v;
        u = v, v = t;
    }
    return mod(u, m);
}

vector<long long> stonesNeeded(long long a, long long b, long long p, long long s, const vector<long long>& loads) {
    long long g = a, h = b;
    while (h) {
        long long t = g % h;
        g = h, h = t;
    }
    long long step = b / g, inv = inverse(a / g, step);
    vector<long long> out;
    for (long long w : loads) {
        long long best = -1;
        if (w % g == 0) {
            long long x0 = (w / g) % step * inv % step;
            long long left = max(-p, -floorDiv(b * s - w, a));
            long long right = min(p, floorDiv(w + b * s, a));
            long long first = left + mod(x0 - left, step);
            long long last = right - mod(right - x0, step);
            if (first <= last) {
                long long near0 = -mod(-x0, step), near1 = w / a - mod(w / a - x0, step);
                for (long long x : {first, last, near0, near0 + step, near1, near1 + step}) {
                    x = min(max(x, first), last);
                    long long stones = llabs(x) + llabs((w - a * x) / b);
                    if (best < 0 || stones < best) best = stones;
                }
            }
        }
        out.push_back(best);  // viz: serve
    }
    return out;
}

int main() {
    int n;
    long long a, b, p, s;
    cin >> n >> a >> b >> p >> s;
    vector<long long> loads(n);
    for (auto& w : loads) cin >> w;
    for (long long x : stonesNeeded(a, b, p, s, loads)) cout << x << ' ';
    cout << '\n';
    return 0;
}
