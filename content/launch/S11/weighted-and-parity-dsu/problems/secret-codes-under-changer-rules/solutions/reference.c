#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[28001], members[28001];
static long long mul_[28001], add_[28001], pin_[28001], prime_;
static int find_root(int x, long long* a, long long* b) {
    *a = 1;
    *b = 0;
    while (parent[x] != x) {
        *b = (*a * add_[x] + *b) % prime_;
        *a = *a * mul_[x] % prime_;
        x = parent[x];
    }
    return x;
}
static long long inverse_of(long long x) {
    long long r = 1, e = prime_ - 2;
    for (; e; e >>= 1, x = x * x % prime_)
        if (e & 1) r = r * x % prime_;
    return r;
}
/* notes holds q rows kind, a, b, r, s. Write one number per note into out, then the number of ways into out[q]. */
void coin_codes(int n, long long p, int q, const int* notes, long long* out) {
    prime_ = p;
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        members[i] = 1;
        mul_[i] = 1;
        add_[i] = 0;
        pin_[i] = -1;
    }
    for (int t = 0; t < q; t++) {
        const int* note = notes + 5 * t;
        int u = note[1], v = note[2];
        long long r = note[3], s = note[4];
        long long au, bu, av, bv;
        int ru = find_root(u, &au, &bu);
        if (note[0] == 2) {
            out[t] = pin_[ru] < 0 ? -1 : (au * pin_[ru] + bu) % p;
            continue;
        }
        int rv = find_root(v, &av, &bv);
        if (ru == rv) {
            long long k = ((av - r * au) % p + p) % p;
            long long c = ((r * bu + s - bv) % p + p) % p;
            int ok = k != 0 || c == 0;
            if (k) {
                long long x = c * inverse_of(k) % p;
                ok = pin_[ru] < 0 || pin_[ru] == x;
                if (ok) pin_[ru] = x;
            }
            out[t] = ok;
            continue;
        }
        long long back = inverse_of(av);
        long long m = back * r % p * au % p;
        long long h = back * (((r * bu + s - bv) % p + p) % p) % p;
        if (pin_[ru] >= 0 && pin_[rv] >= 0 && (m * pin_[ru] + h) % p != pin_[rv]) {
            out[t] = 0;
            continue;
        }
        if (members[ru] < members[rv]) {
            m = inverse_of(m);
            h = (p - h * m % p) % p;
            int swapped = ru; ru = rv; rv = swapped;
        }
        parent[rv] = ru;
        mul_[rv] = m;
        add_[rv] = h;
        members[ru] += members[rv];
        if (pin_[ru] < 0 && pin_[rv] >= 0) pin_[ru] = (pin_[rv] - h + p) % p * inverse_of(m) % p;
        out[t] = 1;
    }
    long long ways = 1;
    for (int i = 1; i <= n; i++)
        if (parent[i] == i && pin_[i] < 0) ways = ways * p % 1000000007LL;
    out[q] = ways;
}

int main(void) {
    int n, q;
    long long p;
    if (scanf("%d %d %lld", &n, &q, &p) != 3) return 0;
    int* notes = (int*)calloc((size_t)q * 5, sizeof(int));
    for (int i = 0; i < q; i++) {
        int* note = notes + 5 * i;
        if (scanf("%d %d", &note[0], &note[1]) != 2) return 0;
        if (note[0] == 1 && scanf("%d %d %d", &note[2], &note[3], &note[4]) != 3) return 0;
    }
    long long* out = (long long*)calloc(q + 1, sizeof(long long));
    coin_codes(n, p, q, notes, out);
    for (int i = 0; i <= q; i++) printf("%lld\n", out[i]);
    free(notes);
    free(out);
    return 0;
}
