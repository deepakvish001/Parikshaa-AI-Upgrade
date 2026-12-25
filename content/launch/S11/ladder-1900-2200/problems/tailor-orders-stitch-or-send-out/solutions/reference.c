#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int t, w, f; } Job;
static int by_ratio(const void* x, const void* y) {
    const Job* a = (const Job*)x;
    const Job* b = (const Job*)y;
    return a->t * b->w - b->t * a->w;
}
long long min_cost(int n, const int* t, const int* w, const int* f) {
    Job* jobs = (Job*)malloc(n * sizeof(Job));
    int total = 0;
    for (int i = 0; i < n; i++) {
        jobs[i].t = t[i];
        jobs[i].w = w[i];
        jobs[i].f = f[i];
        total += t[i];
    }
    qsort(jobs, n, sizeof(Job), by_ratio);
    long long* best = (long long*)malloc((total + 1) * sizeof(long long));
    for (int h = 0; h <= total; h++) best[h] = 1000000000000000000LL;
    best[0] = 0;
    int used = 0;
    for (int i = 0; i < n; i++) {
        used += jobs[i].t;
        for (int hour = used; hour >= 0; hour--) {
            long long value = best[hour] + jobs[i].f;
            if (hour >= jobs[i].t) {
                long long keep = best[hour - jobs[i].t] + (long long)jobs[i].w * hour;
                if (keep < value) value = keep;
            }
            best[hour] = value;
        }
    }
    long long answer = best[0];
    for (int h = 1; h <= total; h++) if (best[h] < answer) answer = best[h];
    free(best);
    free(jobs);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* f = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &w[i], &f[i]);
    printf("%lld\n", min_cost(n, t, w, f));
    free(t); free(w); free(f);
    return 0;
}
