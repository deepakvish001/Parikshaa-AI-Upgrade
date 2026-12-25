#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp(const void* a, const void* b) {
    const int* x = a;
    const int* y = b;
    return x[0] * y[1] - y[0] * x[1];
}

long long least_grumbling(int n, int jobs[][2]) {
    long long after = 0, clock = 0, total = 0, best = 0;
    for (int i = 0; i < n; i++) after += jobs[i][1];
    qsort(jobs, n, sizeof jobs[0], cmp);
    for (int i = 0; i < n; i++) {
        int minutes = jobs[i][0], weight = jobs[i][1];
        clock += minutes;
        after -= weight;
        total += weight * clock;
        long long saving = weight * clock + minutes * after;
        if (saving > best) best = saving;
    }
    return total - best;
}

int main(void) {
    static int jobs[100000][2];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &jobs[i][0], &jobs[i][1]);
    printf("%lld\n", least_grumbling(n, jobs));
    return 0;
}
