#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long l, r;
} Job;

static int by_start(const void* a, const void* b) {
    const Job* x = (const Job*)a;
    const Job* y = (const Job*)b;
    if (x->l != y->l) return x->l < y->l ? -1 : 1;
    if (x->r != y->r) return x->r < y->r ? -1 : 1;
    return 0;
}

/* The stove burns during [l, r), so a job ending at 20 and one starting at 20 join.
   Writes the total minutes and the number of burns. */
void stove_report(Job* jobs, int n, long long* total_out, int* burns_out) {
    qsort(jobs, n, sizeof(Job), by_start);
    long long start = jobs[0].l, end = jobs[0].r, total = 0;
    int burns = 1;
    for (int i = 1; i < n; i++) {
        if (jobs[i].l <= end) {
            /* touches or overlaps: keep the larger end */
            if (jobs[i].r > end) end = jobs[i].r;
        } else {
            /* a real gap: close this burn, light the stove again */
            total += end - start;
            start = jobs[i].l;
            end = jobs[i].r;
            burns++;
        }
    }
    total += end - start;
    *total_out = total;
    *burns_out = burns;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    Job* jobs = (Job*)malloc(sizeof(Job) * 30001);
    while (t--) {
        int n;
        scanf("%d", &n);
        for (int i = 0; i < n; i++) scanf("%lld %lld", &jobs[i].l, &jobs[i].r);
        long long total;
        int burns;
        stove_report(jobs, n, &total, &burns);
        printf("%lld %d\n", total, burns);
    }
    free(jobs);
    return 0;
}
