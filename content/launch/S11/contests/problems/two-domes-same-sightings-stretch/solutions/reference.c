#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    unsigned long long total;
    int at;
} Mark;

static int by_total(const void* x, const void* y) {
    const Mark* p = x;
    const Mark* q = y;
    if (p->total != q->total) return p->total < q->total ? -1 : 1;
    return p->at - q->at;
}

/* Returns the count of matching stretches and writes the longest length. */
long long agreeing_stretches(int n, const int* a, const int* b, int* longest) {
    static unsigned long long weight[100001];
    unsigned long long s = (unsigned long long)time(NULL) * 2654435761ULL + 12345ULL;
    for (int i = 0; i <= 100000; i++) {
        s += 0x9E3779B97F4A7C15ULL;
        unsigned long long z = s;
        z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9ULL;
        z = (z ^ (z >> 27)) * 0x94D049BB133111EBULL;
        weight[i] = z ^ (z >> 31);
    }
    Mark* at = malloc((n + 1) * sizeof(Mark));
    unsigned long long total = 0;
    at[0].total = 0;
    at[0].at = 0;
    for (int i = 0; i < n; i++) {
        total += weight[a[i]] - weight[b[i]];
        at[i + 1].total = total;
        at[i + 1].at = i + 1;
    }
    qsort(at, n + 1, sizeof(Mark), by_total);
    long long count = 0;
    int best = 0, start = 0;
    for (int i = 1; i <= n; i++) {
        if (at[i].total != at[start].total) start = i;
        count += i - start;
        if (at[i].at - at[start].at > best) best = at[i].at - at[start].at;
    }
    free(at);
    *longest = best;
    return count;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = malloc(n * sizeof(int));
    int* b = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) scanf("%d", &b[i]);
    int longest;
    long long count = agreeing_stretches(n, a, b, &longest);
    printf("%lld %d\n", count, longest);
    free(a);
    free(b);
    return 0;
}
