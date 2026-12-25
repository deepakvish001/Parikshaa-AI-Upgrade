#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MOD 1000000007LL
/* out[(i + j) % m] += a[i] * b[j] */
static void conv(int m, const long long* a, const long long* b, long long* out) {
    for (int i = 0; i < m; i++) {
        if (!a[i]) continue;
        for (int j = 0, at = i; j < m; j++) {
            out[at] += a[i] * b[j] % MOD;
            if (++at == m) at = 0;
        }
    }
}

static void flip(int m, const long long* a, long long* r) {
    for (int i = 0; i < m; i++) r[i] = a[(m - i) % m];
}

/* buttons is b*2: kind d. Writes m counts into v. */
void hand_counts(int m, int s, long long n, int b, const int* buttons, long long* v) {
    static long long turn[500], mirror[500], t[500], f[500], next[500], back[500];
    for (int i = 0; i < b; i++) (buttons[2 * i] ? mirror : turn)[buttons[2 * i + 1]]++;
    for (int i = 0; i < m; i++) v[i] = i == s;
    for (long long e = n; e > 0; e >>= 1) {
        if (e & 1) {
            memset(next, 0, sizeof(next));
            conv(m, v, turn, next);
            flip(m, v, back);
            conv(m, back, mirror, next);
            for (int i = 0; i < m; i++) v[i] = next[i] % MOD;
        }
        memset(t, 0, sizeof(t));
        memset(f, 0, sizeof(f));
        conv(m, turn, turn, t);
        flip(m, mirror, back);
        conv(m, back, mirror, t);
        conv(m, mirror, turn, f);
        flip(m, turn, back);
        conv(m, back, mirror, f);
        for (int i = 0; i < m; i++) turn[i] = t[i] % MOD, mirror[i] = f[i] % MOD;
    }
}

int main(void) {
    int m, s, b;
    long long n;
    if (scanf("%d %d %lld %d", &m, &s, &n, &b) != 4) return 0;
    static int buttons[2000];
    static long long v[500];
    for (int i = 0; i < 2 * b; i++) scanf("%d", &buttons[i]);
    hand_counts(m, s, n, b, buttons, v);
    for (int i = 0; i < m; i++) printf("%lld ", v[i]);
    printf("\n");
    return 0;
}
