#include <stdio.h>
#include <stdlib.h>

typedef long long ll;
static const ll LIMIT = 1000000000000000000LL; /* 10^18 */

/* Multiples of d in l..r, both ends included. */
static ll between(ll l, ll r, ll d) { return r / d - (l - 1) / d; }

static ll gcd(ll x, ll y) {
    while (y != 0) {
        ll t = x % y;
        x = y;
        y = t;
    }
    return x;
}

int main(void) {
    int q;
    ll k, a, b;
    if (scanf("%d %lld %lld %lld", &q, &k, &a, &b) != 4) return 0;
    ll g = gcd(a, b);
    /* lcm = a / g * b can pass 2^63: cap it at LIMIT + 1, which no r reaches. */
    ll both = (a / g > LIMIT / b) ? LIMIT + 1 : a / g * b;
    char *out = malloc((size_t)q * 42 + 16);
    size_t olen = 0;
    for (int i = 0; i < q; i++) {
        ll l, r;
        if (scanf("%lld %lld", &l, &r) != 2) return 0;
        ll sealed = between(l, r, k);
        ll kept = (r - l + 1) - between(l, r, a) - between(l, r, b) + between(l, r, both);
        olen += (size_t)sprintf(out + olen, "%lld %lld\n", sealed, kept);
    }
    fwrite(out, 1, olen, stdout);
    free(out);
    return 0;
}
