#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long rise, run;
} Limit;

static int by_slope(const void* one, const void* two) {
    const Limit* s = (const Limit*)one;
    const Limit* t = (const Limit*)two;
    long long left = s->rise * t->run, right = t->rise * s->run;
    return (left > right) - (left < right);
}

/* x, h: the n cranes from west to east. p[k], d[k]: moment k. Writes q counts into counts. */
void sunlit_lamps(int n, int q, const long long* x, const long long* h, const long long* p, const long long* d, int* counts) {
    int* st = (int*)malloc(n * sizeof(int));
    Limit* limits = (Limit*)malloc(n * sizeof(Limit));
    int top = 0, size = 0, always = 0;
    for (int j = 0; j < n; j++) {
        while (top >= 2) {
            int a = st[top - 2], b = st[top - 1];
            if ((h[a] - h[j]) * (x[j] - x[b]) < (h[b] - h[j]) * (x[j] - x[a])) break;
            top--;
        }
        long long rise = -1, run = 1;
        if (top > 0) {
            rise = h[st[top - 1]] - h[j];
            run = x[j] - x[st[top - 1]];
        }
        if (rise < 0) {
            always++;
        } else {
            limits[size].rise = rise;
            limits[size].run = run;
            size++;
        }
        st[top++] = j;
    }
    qsort(limits, size, sizeof(Limit), by_slope);
    for (int k = 0; k < q; k++) {
        int low = 0, high = size;
        while (low < high) {
            int mid = (low + high) / 2;
            if (limits[mid].rise * d[k] < p[k] * limits[mid].run) low = mid + 1;
            else high = mid;
        }
        counts[k] = always + low;
    }
    free(st);
    free(limits);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* h = (long long*)malloc(n * sizeof(long long));
    long long* p = (long long*)malloc(q * sizeof(long long));
    long long* d = (long long*)malloc(q * sizeof(long long));
    int* counts = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &h[i]);
    for (int k = 0; k < q; k++) scanf("%lld %lld", &p[k], &d[k]);
    sunlit_lamps(n, q, x, h, p, d, counts);
    for (int k = 0; k < q; k++) printf("%d ", counts[k]);
    printf("\n");
    return 0;
}
