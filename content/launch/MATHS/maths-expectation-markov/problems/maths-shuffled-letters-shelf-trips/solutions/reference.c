#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

// v holds n village codes. Put the answer, in lowest terms, into *p and *q.
void shelf_trips(int n, int* v, long long* p, long long* q) {
    qsort(v, n, sizeof(int), by_value);
    long long squares = 0, run = 0;
    for (int i = 0; i < n; i++) {
        run = (i > 0 && v[i] == v[i - 1]) ? run + 1 : 1;
        squares += 2 * run - 1;
    }
    long long top = n + (long long)n * n - squares;
    long long a = top, b = n;
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    *p = top / a;
    *q = n / a;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* v = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
    long long p, q;
    shelf_trips(n, v, &p, &q);
    printf("%lld %lld\n", p, q);
    free(v);
    return 0;
}
