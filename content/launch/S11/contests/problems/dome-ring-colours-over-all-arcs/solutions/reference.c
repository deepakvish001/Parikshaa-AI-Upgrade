#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int cmp_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

long long arc_colours(int n, const int* c) {
    long long* a = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) a[i] = (long long)c[i] * 131072 + i;
    qsort(a, n, sizeof(long long), cmp_key);
    long long total = 0;
    for (int from = 0; from < n;) {
        int to = from;
        while (to < n && a[to] / 131072 == a[from] / 131072) to++;
        total += (long long)n * n;
        long long previous = a[to - 1] % 131072 - n;
        for (int i = from; i < to; i++) {
            long long gap = a[i] % 131072 - previous - 1;
            total -= gap * (gap + 1) / 2;
            previous = a[i] % 131072;
        }
        from = to;
    }
    free(a);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* c = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &c[i]);
    printf("%lld\n", arc_colours(n, c));
    return 0;
}
