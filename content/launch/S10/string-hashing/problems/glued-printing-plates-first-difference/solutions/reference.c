#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef unsigned long long u64;
#define MOD ((1ULL << 61) - 1)
#define BASE 131542391ULL

static u64 mulm(u64 a, u64 b) {
    __uint128_t p = (__uint128_t)a * b;
    u64 r = (u64)(p >> 61) + (u64)(p & MOD);
    return r >= MOD ? r - MOD : r;
}

static u64 powm(u64 e) {
    u64 r = 1, b = BASE;
    for (; e; e >>= 1, b = mulm(b, b))
        if (e & 1) r = mulm(r, b);
    return r;
}

static const int *LEFT, *RIGHT;
static long long SIZE[105];
static u64 VALUE[105], POWER[105];
static u64* PRE[105];

static u64 prefix(int v, long long k) {
    u64 h = 0;
    while (!PRE[v]) {
        int a = LEFT[v];
        if (k <= SIZE[a]) v = a;
        else {
            h = (mulm(h, POWER[a]) + VALUE[a]) % MOD;
            k -= SIZE[a];
            v = RIGHT[v];
        }
    }
    return (mulm(h, powm(k)) + PRE[v][k]) % MOD;
}
/* word[v] is NULL for a glued plate v (1-based), made of a[v] and b[v] */
void first_differences(int m, char** word, const int* a, const int* b, int q, const int* x, const int* y, long long* out) {
    LEFT = a;
    RIGHT = b;
    for (int v = 1; v <= m; v++) {
        if (word[v]) {
            int len = strlen(word[v]);
            PRE[v] = calloc(len + 1, sizeof(u64));
            for (int i = 0; i < len; i++) PRE[v][i + 1] = (mulm(PRE[v][i], BASE) + word[v][i]) % MOD;
            SIZE[v] = len;
            VALUE[v] = PRE[v][len];
            POWER[v] = powm(len);
        } else {
            SIZE[v] = SIZE[a[v]] + SIZE[b[v]];
            VALUE[v] = (mulm(VALUE[a[v]], POWER[b[v]]) + VALUE[b[v]]) % MOD;
            POWER[v] = mulm(POWER[a[v]], POWER[b[v]]);
        }
    }
    for (int i = 0; i < q; i++) {
        int u = x[i], w = y[i];
        long long shorter = SIZE[u] < SIZE[w] ? SIZE[u] : SIZE[w];
        out[i] = 0;
        if (SIZE[u] == SIZE[w] && VALUE[u] == VALUE[w]) continue;
        long long lo = 0, hi = shorter;
        while (lo < hi) {
            long long mid = (lo + hi + 1) / 2;
            if (prefix(u, mid) == prefix(w, mid)) lo = mid;
            else hi = mid - 1;
        }
        out[i] = lo + 1;
    }
}

int main(void) {
    int m, q;
    if (scanf("%d %d", &m, &q) != 2) return 0;
    static char* word[105];
    static int a[105], b[105];
    static char buf[5000];
    for (int v = 1; v <= m; v++) {
        char kind[2];
        scanf("%1s", kind);
        if (kind[0] == 'C') {
            scanf("%4999s", buf);
            word[v] = strcpy(malloc(strlen(buf) + 1), buf);
        } else {
            scanf("%d %d", &a[v], &b[v]);
        }
    }
    int* x = malloc(q * sizeof(int));
    int* y = malloc(q * sizeof(int));
    long long* out = malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%d %d", &x[i], &y[i]);
    first_differences(m, word, a, b, q, x, y, out);
    for (int i = 0; i < q; i++) printf("%lld\n", out[i]);
    return 0;
}
