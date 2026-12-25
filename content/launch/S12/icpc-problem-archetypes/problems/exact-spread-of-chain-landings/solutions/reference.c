#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned __int128 u128;
typedef struct {
    u128 f, g, h;
} Sums;

/* over i = 0..n with v = (a*i+b)/c: sum of v, of i*v, of v*v */
static Sums sums(u128 a, u128 b, u128 c, u128 n) {
    Sums out = {0, 0, 0};
    if (a >= c || b >= c) {
        u128 u = a / c, w = b / c;
        Sums s = sums(a % c, b % c, c, n);
        u128 one = n * (n + 1) / 2, two = n * (n + 1) * (2 * n + 1) / 6;
        out.f = s.f + u * one + w * (n + 1);
        out.g = s.g + u * two + w * one;
        out.h = s.h + u * u * two + w * w * (n + 1) + 2 * u * w * one + 2 * u * s.g + 2 * w * s.f;
        return out;
    }
    u128 top = (a * n + b) / c;
    if (top == 0) return out;
    Sums s = sums(c, c - b - 1, a, top - 1);
    out.f = n * top - s.f;
    out.g = (top * n * (n + 1) - s.h - s.f) / 2;
    out.h = n * top * (top + 1) - 2 * s.g - 2 * s.f - out.f;
    return out;
}

static void print_number(unsigned __int128 v) {
    char digits[50];
    int length = 0;
    do {
        digits[length++] = (char)('0' + (int)(v % 10));
        v /= 10;
    } while (v > 0);
    while (length > 0) putchar(digits[--length]);
}

/* Writes the variance in lowest terms to p and q. */
void wear_spread(long long nn, long long mm, long long aa, long long bb, unsigned __int128* p, unsigned __int128* q) {
    u128 n = nn, m = mm, a = aa % mm, b = bb % mm;
    Sums s = sums(a, b, m, n - 1);
    u128 one = n * (n - 1) / 2, two = n * (n - 1) * (2 * n - 1) / 6;
    u128 s1 = a * one + b * n - m * s.f;
    u128 s2 = a * a * two + 2 * a * b * one + b * b * n - 2 * m * (a * s.g + b * s.f) + m * m * s.h;
    u128 num = n * s2 - s1 * s1;
    u128 den = n * n;
    u128 x = num, y = den;
    while (y != 0) {
        u128 r = x % y;
        x = y;
        y = r;
    }
    *p = num / x;
    *q = den / x;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, m, a, b;
        if (scanf("%lld %lld %lld %lld", &n, &m, &a, &b) != 4) break;
        unsigned __int128 p, q;
        wear_spread(n, m, a, b, &p, &q);
        print_number(p);
        putchar(' ');
        print_number(q);
        putchar('\n');
    }
    return 0;
}
