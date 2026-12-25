#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long s, e; } Job;

static int by_start(const void* a, const void* b) {
    long long x = ((const Job*)a)->s, y = ((const Job*)b)->s;
    return (x > y) - (x < y);
}

/* Returns the number of runs and writes the busy minutes. */
int mill_blocks(int n, long long q, Job* jobs, long long* busy) {
    qsort(jobs, n, sizeof(Job), by_start);
    long long start = jobs[0].s, finish = jobs[0].e, total = 0;
    int runs = 1;
    for (int i = 0; i < n; i++) {
        if (jobs[i].s <= finish + (finish - start) / q) {
            if (jobs[i].e > finish) finish = jobs[i].e;
        } else {
            total += finish - start + (finish - start) / q;
            runs++;
            start = jobs[i].s;
            finish = jobs[i].e;
        }
    }
    *busy = total + finish - start + (finish - start) / q;
    return runs;
}

int main(void) {
    int n;
    long long q;
    if (scanf("%d %lld", &n, &q) != 2) return 0;
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &jobs[i].s, &jobs[i].e);
    long long busy;
    int runs = mill_blocks(n, q, jobs, &busy);
    printf("%d %lld\n", runs, busy);
    return 0;
}
