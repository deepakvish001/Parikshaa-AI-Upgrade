#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long p, d;
} File;

/* Earliest due hour first. */
static int byDue(const void *a, const void *b) {
    long long x = ((const File *)a)->d, y = ((const File *)b)->d;
    return (x > y) - (x < y);
}

/* One file at a time, from hour 0, no breaks. A file that ends at hour T is late by max(0, T - due).
   Exchange argument: the file with the earlier due hour should go first. */
long long least_lateness(File *f, int n) {
    qsort(f, n, sizeof(File), byDue);
    long long clock = 0, worst = 0;
    for (int i = 0; i < n; i++) {
        clock += f[i].p;
        long long late = clock - f[i].d;
        if (late > worst) worst = late;
    }
    return worst;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        File *f = malloc(sizeof(File) * n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &f[i].p, &f[i].d);
        printf("%lld\n", least_lateness(f, n));
        free(f);
    }
    return 0;
}
