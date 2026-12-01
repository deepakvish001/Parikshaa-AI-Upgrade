#include <stdio.h>
#include <stdlib.h>

/* A hash table from a number to the step at which it was first shown. Instead of clearing it for
   every start, each slot remembers which start (stamp) wrote it; an old stamp means "empty". */
#define CAP (1 << 17)

static long long keys[CAP];
static int vals[CAP];
static int stamp_of[CAP];

static int slot_of(long long key, int stamp) {
    unsigned long long h = (unsigned long long)key * 11400714819323198485ULL;
    int s = (int)(h >> 47);   /* the top 17 bits */
    while (stamp_of[s] == stamp && keys[s] != key) s = (s + 1) & (CAP - 1);
    return s;
}

int main(void) {
    int w, q;
    if (scanf("%d %d", &w, &q) != 2) return 0;
    long long half = 1;
    for (int d = 0; d < w / 2; d++) half *= 10;
    long long size = half * half;
    for (int k = 1; k <= q; k++) {
        long long x;
        scanf("%lld", &x);
        int step = 0;
        for (;;) {
            int s = slot_of(x, k);
            if (stamp_of[s] == k) {
                printf("%d %d\n", step, step - vals[s]);
                break;
            }
            stamp_of[s] = k;
            keys[s] = x;
            vals[s] = step;
            x = x * x / half % size;
            step++;
        }
    }
    return 0;
}
