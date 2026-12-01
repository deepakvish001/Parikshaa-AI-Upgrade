#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long c, e;
} Plate;

/* Largest eat first. */
static int byEatDesc(const void *a, const void *b) {
    long long x = ((const Plate *)a)->e, y = ((const Plate *)b)->e;
    return (x < y) - (x > y);
}

/* One tawa: the plates are cooked one after another, from minute 0.
   Plate i takes p[i].c minutes on the tawa, then the friend eats for p[i].e minutes.
   Exchange argument: the slowest eater should get the plate first. */
long long finish_time(Plate *p, int n) {
    qsort(p, n, sizeof(Plate), byEatDesc);
    long long clock = 0, best = 0;
    for (int i = 0; i < n; i++) {
        clock += p[i].c;
        long long done = clock + p[i].e;
        if (done > best) best = done;
    }
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        Plate *p = malloc(sizeof(Plate) * n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &p[i].c, &p[i].e);
        printf("%lld\n", finish_time(p, n));
        free(p);
    }
    return 0;
}
