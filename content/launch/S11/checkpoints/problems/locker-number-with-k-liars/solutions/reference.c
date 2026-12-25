#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long p = *(const long long*)a, q = *(const long long*)b;
    return (p > q) - (p < q);
}

/* statement i has kind t[i] and number x[i]. Returns the count and writes the smallest number. */
long long open_lockers(long long top, int n, int k, const int* t, const int* x, long long* smallest) {
    int lies = 0, size = 0;
    long long* events = (long long*)malloc(sizeof(long long) * 2 * n);
    for (int i = 0; i < n; i++) {
        if (t[i] == 1) {
            lies++;
            events[size++] = x[i] * 4LL;
        } else if (t[i] == 2) {
            events[size++] = (x[i] + 1LL) * 4 + 2;
        } else {
            events[size++] = x[i] * 4LL + 2;
            events[size++] = (x[i] + 1LL) * 4;
        }
    }
    qsort(events, size, sizeof(long long), by_value);
    long long total = 0, first = 0, start = 1;
    for (int i = 0; i <= size; i++) {
        long long position = i < size ? events[i] / 4 : top + 1;
        long long end = position < top + 1 ? position : top + 1;
        if (end > start) {
            if (lies == k) {
                total += end - start;
                if (first == 0) first = start;
            }
            start = end;
        }
        if (i < size) lies += events[i] % 4 == 2 ? 1 : -1;
    }
    free(events);
    *smallest = first;
    return total;
}

int main(void) {
    long long top;
    int n, k;
    if (scanf("%lld %d %d", &top, &n, &k) != 3) return 0;
    int* t = (int*)malloc(sizeof(int) * n);
    int* x = (int*)malloc(sizeof(int) * n);
    for (int i = 0; i < n; i++) scanf("%d %d", &t[i], &x[i]);
    long long smallest;
    long long total = open_lockers(top, n, k, t, x, &smallest);
    printf("%lld %lld\n", total, smallest);
    free(t);
    free(x);
    return 0;
}
