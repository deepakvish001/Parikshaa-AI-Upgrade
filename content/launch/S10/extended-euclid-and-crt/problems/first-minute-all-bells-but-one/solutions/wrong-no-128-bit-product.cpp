#include <bits/stdc++.h>
using namespace std;

struct Rule {
    long long x, m;  // m == 0 means impossible
};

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

Rule join(Rule a, Rule b) {
    if (!a.m || !b.m) return {0, 0};
    long long g = hcf(a.m, b.m);
    if ((b.x - a.x) % g) return {0, 0};
    long long step = b.m / g;
    long long d = (b.x - a.x) / g % step;
    if (d < 0) d += step;
    long long t = (long long)((unsigned long long)d * (unsigned long long)inverse(a.m / g, step)) % step;
    if (t < 0) t += step;
    return {a.x + a.m * t, a.m * step};
}

// bell i rings at x when x % p[i] == r[i]. Return the first x with at least n - 1 ringing bells, or -1.
long long firstMinute(const vector<long long>& p, const vector<long long>& r) {
    int n = p.size();
    vector<Rule> after(n + 1, Rule{0, 1});
    for (int i = n - 1; i >= 0; i--) after[i] = join(after[i + 1], {r[i], p[i]});
    Rule before{0, 1};
    long long best = -1;
    for (int i = 0; i < n; i++) {
        Rule both = join(before, after[i + 1]);  // viz: drop
        if (both.m && (best < 0 || both.x < best)) best = both.x;
        before = join(before, {r[i], p[i]});  // viz: grow
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> p(n), r(n);
    for (int i = 0; i < n; i++) cin >> p[i] >> r[i];
    cout << firstMinute(p, r) << '\n';
    return 0;
}
