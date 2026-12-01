#include <stdio.h>
#include <stdlib.h>

/* qsort by t / w, compared as t_a * w_b against t_b * w_a in 64 bits. */
typedef struct {
    long long t, w;
} Job;

static int cmp_job(const void *pa, const void *pb) {
    const Job *a = pa, *b = pb;
    long long l = a->t * b->w, r = b->t * a->w;
    return (l > r) - (l < r);
}

int main(void) {
    const long long MOD = 1000000007LL;
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Job *j = malloc(sizeof(Job) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld %lld", &j[i].t, &j[i].w) != 2) return 0;
    qsort(j, (size_t)n, sizeof(Job), cmp_job);
    long long clock = 0, total = 0;
    for (int i = 0; i < n; i++) {
        clock += j[i].t;
        total = (total + j[i].w % MOD * (clock % MOD)) % MOD;
    }
    printf("%lld\n", total);
    free(j);
    return 0;
}
