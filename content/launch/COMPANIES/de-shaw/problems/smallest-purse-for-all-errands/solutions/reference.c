#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long need, change; } Job;

static int order(const void *p, const void *q) {
    const Job *x = p, *y = q;
    int gx = x->change >= 0, gy = y->change >= 0;
    if (gx != gy) return gy - gx;
    long long a = gx ? x->need : -(x->need + x->change);
    long long b = gy ? y->need : -(y->need + y->change);
    return (a > b) - (a < b);
}

long long smallest_purse(int n, const long long *need, const long long *change) {
    Job *jobs = malloc(n * sizeof(Job));
    for (int i = 0; i < n; i++) {
        jobs[i].need = need[i];
        jobs[i].change = change[i];
    }
    qsort(jobs, n, sizeof(Job), order);
    long long have = 0, start = 0;
    for (int i = 0; i < n; i++) {
        if (jobs[i].need - have > start) start = jobs[i].need - have;
        have += jobs[i].change;
    }
    free(jobs);
    return start;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long *need = malloc(n * sizeof(long long));
    long long *change = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) if (scanf("%lld %lld", &need[i], &change[i]) != 2) return 0;
    printf("%lld\n", smallest_purse(n, need, change));
    return 0;
}
