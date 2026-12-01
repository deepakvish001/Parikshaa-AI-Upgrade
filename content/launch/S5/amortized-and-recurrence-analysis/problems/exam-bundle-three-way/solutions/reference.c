#include <stdio.h>
#include <stdlib.h>

/* A small open-addressing hash table: keys[i] = n, vals[i] = work(n). Key 0 means "empty",
   which is safe because work(0) = 0 is never stored. At most about 350000 different n appear. */
#define CAP (1 << 20)
long long *keys, *vals;

static unsigned long long slot_of(long long n) {
    unsigned long long h = (unsigned long long)n * 11400714819323198485ULL;
    return h >> 44; /* top 20 bits */
}

long long work(long long n) {
    if (n == 0) return 0;
    unsigned long long i = slot_of(n);
    while (keys[i] != 0) {
        if (keys[i] == n) return vals[i];
        i = (i + 1) & (CAP - 1);
    }
    long long res = n + work(n / 2) + work(n / 3) + work(n / 6);
    /* the recursion may have filled slot i, so look for a free slot again */
    i = slot_of(n);
    while (keys[i] != 0) i = (i + 1) & (CAP - 1);
    keys[i] = n;
    vals[i] = res;
    return res;
}

int main(void) {
    keys = calloc(CAP, sizeof(long long));
    vals = calloc(CAP, sizeof(long long));
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int q = 0; q < t; q++) {
        long long n;
        scanf("%lld", &n);
        printf("%lld\n", work(n));
    }
    return 0;
}
