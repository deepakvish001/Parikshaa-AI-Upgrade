#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct branch {
    long long due;
    int place;
};
static int by_due(const void* x, const void* y) {
    long long a = ((const struct branch*)x)->due, b = ((const struct branch*)y)->due;
    return (a > b) - (a < b);
}
/* p, w, d are indexed by place 2..n. Returns the latest start, or -1. */
long long latest_start(int n, const int* p, const int* w, const long long* d) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next_one = (int*)malloc((n + 1) * sizeof(int));
    long long* tour = (long long*)calloc(n + 1, sizeof(long long));
    long long* latest = (long long*)calloc(n + 1, sizeof(long long));
    struct branch* list = (struct branch*)malloc((n + 1) * sizeof(struct branch));
    for (int i = 0; i <= n; i++) head[i] = 0;
    for (int v = n; v >= 1; v--) {
        long long limit = v > 1 ? d[v] : 1000000000000000000LL, used = 0;
        int count_of = 0;
        for (int c = head[v]; c; c = next_one[c]) {
            list[count_of].due = latest[c] + w[c] + tour[c];
            list[count_of].place = c;
            count_of++;
        }
        qsort(list, count_of, sizeof(struct branch), by_due);
        for (int k = 0; k < count_of; k++) {
            int c = list[k].place;
            if (latest[c] - w[c] - used < limit) limit = latest[c] - w[c] - used;
            used += tour[c] + 2LL * w[c];
        }
        latest[v] = limit;
        tour[v] = used;
        if (v > 1) {
            next_one[v] = head[p[v]];
            head[p[v]] = v;
        }
    }
    long long answer = latest[1] < 0 ? -1 : latest[1];
    free(head);
    free(next_one);
    free(tour);
    free(latest);
    free(list);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)calloc(n + 1, sizeof(int));
    int* w = (int*)calloc(n + 1, sizeof(int));
    long long* d = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 2; i <= n; i++) scanf("%d %d %lld", &p[i], &w[i], &d[i]);
    printf("%lld\n", latest_start(n, p, w, d));
    return 0;
}
