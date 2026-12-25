#include <bits/stdc++.h>
using namespace std;

typedef unsigned __int128 u128;
struct Sums {
    u128 f, g, h;
};

// over i = 0..n with v = (a*i+b)/c: sum of v, of i*v, of v*v
Sums sums(u128 a, u128 b, u128 c, u128 n) {
    if (a >= c || b >= c) {
        u128 u = a / c, w = b / c;
        Sums s = sums(a % c, b % c, c, n);  // viz: reduce
        u128 one = n * (n + 1) / 2, two = n * (n + 1) * (2 * n + 1) / 6;
        return {s.f + u * one + w * (n + 1),
                s.g + u * two + w * one,
                s.h + u * u * two + w * w * (n + 1) + 2 * u * w * one + 2 * u * s.g + 2 * w * s.f};
    }
    u128 top = (a * n + b) / c;
    if (top == 0) return {0, 0, 0};
    Sums s = sums(c, c - b - 1, a, top - 1);  // viz: swap
    u128 f = n * top - s.f;
    u128 g = (top * n * (n + 1) - s.h - s.f) / 2;
    u128 h = n * top * (top + 1) - 2 * s.g - 2 * s.f - f;
    return {f, g, h};
}

string digitsOf(unsigned __int128 v) {
    string out;
    do {
        out.push_back(char('0' + (int)(v % 10)));
        v /= 10;
    } while (v > 0);
    reverse(out.begin(), out.end());
    return out;
}

// Return {p, q} of the variance in lowest terms, as decimal strings.
pair<string, string> wearSpread(long long nn, long long mm, long long aa, long long bb) {
    u128 n = nn, m = mm, a = aa % mm, b = bb % mm;
    Sums s = sums(a, b, m, n - 1);
    u128 one = n * (n - 1) / 2, two = n * (n - 1) * (2 * n - 1) / 6;
    u128 s1 = a * one + b * n - m * s.f;
    u128 s2 = a * a * two + 2 * a * b * one + b * b * n - 2 * m * (a * s.g + b * s.f) + m * m * s.h;
    s2 = (unsigned long long)s2;
    u128 num = n * s2 - s1 * s1;
    u128 den = n * n;
    u128 x = num, y = den;
    while (y != 0) {
        u128 r = x % y;
        x = y;
        y = r;
    }
    return {digitsOf(num / x), digitsOf(den / x)};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        long long n, m, a, b;
        cin >> n >> m >> a >> b;
        auto [p, q] = wearSpread(n, m, a, b);
        cout << p << ' ' << q << '\n';
    }
    return 0;
}
