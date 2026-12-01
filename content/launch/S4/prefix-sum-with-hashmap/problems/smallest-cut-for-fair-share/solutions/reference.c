#include <stdio.h>
#include <stdlib.h>

/* Open addressing hash map: residue of a prefix -> the LAST prefix length with it. */
#define CAP (1 << 19)
static long long keys[CAP];
static int vals[CAP];
static char used[CAP];

static unsigned slot_of(long long k) {
    unsigned long long h = (unsigned long long)k * 11400714819323198485ULL;
    return (unsigned)(h >> 45) & (CAP - 1);
}

static int lookup(long long k) {
    unsigned s = slot_of(k);
    while (used[s]) {
        if (keys[s] == k) return vals[s];
        s = (s + 1) & (CAP - 1);
    }
    return -1;
}

static void store(long long k, int v) {
    unsigned s = slot_of(k);
    while (used[s] && keys[s] != k) s = (s + 1) & (CAP - 1);
    used[s] = 1;
    keys[s] = k;
    vals[s] = v;
}

int main(void) {
    int n;
    long long p;
    if (scanf("%d %lld", &n, &p) != 2) return 0;
    long long *a = malloc(sizeof(long long) * (size_t)n);
    long long total = 0;
    for (int i = 0; i < n; i++) {
        scanf("%lld", &a[i]);
        total += a[i];
    }
    long long need = total % p;
    if (need == 0) {
        printf("0\n");
        free(a);
        return 0;
    }
    store(0, 0);
    long long pre = 0;
    int best = n;
    for (int j = 1; j <= n; j++) {
        pre = (pre + a[j - 1]) % p;
        long long want = ((pre - need) % p + p) % p;
        int at = lookup(want);
        if (at >= 0 && j - at < best) best = j - at;
        store(pre, j);
    }
    printf("%d\n", best < n ? best : -1);
    free(a);
    return 0;
}
