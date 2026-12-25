#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long l, r; } Job;

static int by_start(const void* a, const void* b) {
    long long x = ((const Job*)a)->l, y = ((const Job*)b)->l;
    return (x > y) - (x < y);
}

static long long heap[60005];
static int held;

static void put(long long v) {
    int i = held++;
    while (i > 0 && heap[(i - 1) / 2] > v) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = v;
}

static void drop_top(void) {
    long long v = heap[--held];
    int i = 0;
    while (2 * i + 1 < held) {
        int j = 2 * i + 1;
        if (j + 1 < held && heap[j + 1] < heap[j]) j++;
        if (heap[j] >= v) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = v;
}

static int enough(const Job* jobs, int m, int c) {
    int i = 0;
    long long hook = 0;
    held = 0;
    while (i < m || held) {
        if (!held) hook = jobs[i].l;
        while (i < m && jobs[i].l <= hook) put(jobs[i++].r);
        for (int s = 0; s < c && held; s++) {
            if (heap[0] < hook) return 0;
            drop_top();
        }
        hook++;
    }
    return 1;
}
/* Actor i can use the hooks from ls[i] forward to rs[i]. Returns the smallest c. */
int fewest_per_hook(long long n, int k, const long long* ls, const long long* rs) {
    Job* jobs = (Job*)malloc(2 * k * sizeof(Job));
    for (int i = 0; i < k; i++) {
        long long end = rs[i] >= ls[i] ? rs[i] : rs[i] + n;
        jobs[2 * i].l = ls[i];
        jobs[2 * i].r = end;
        jobs[2 * i + 1].l = ls[i] + n;
        jobs[2 * i + 1].r = end + n;
    }
    qsort(jobs, 2 * k, sizeof(Job), by_start);
    int low = (int)((k + n - 1) / n), high = k;
    while (low < high) {
        int mid = (low + high) / 2;
        if (enough(jobs, 2 * k, mid)) high = mid;
        else low = mid + 1;
    }
    free(jobs);
    return low;
}

int main(void) {
    long long n;
    int k;
    if (scanf("%lld %d", &n, &k) != 2) return 0;
    static long long ls[30005], rs[30005];
    for (int i = 0; i < k; i++) scanf("%lld %lld", &ls[i], &rs[i]);
    printf("%d\n", fewest_per_hook(n, k, ls, rs));
    return 0;
}
