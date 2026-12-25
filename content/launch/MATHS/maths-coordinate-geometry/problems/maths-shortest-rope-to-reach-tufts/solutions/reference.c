#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) { long long x = *(const long long*)a, y = *(const long long*)b; return (x > y) - (x < y); }
/* Returns r and writes the number of tufts reached. */
long long shortest_rope(int n, long long px, long long py, const long long* x, const long long* y, int k, int* reached) {
    long long* far = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) far[i] = (x[i] - px) * (x[i] - px) + (y[i] - py) * (y[i] - py);
    qsort(far, n, sizeof(long long), by_value);
    long long want = far[k - 1];
    long long r = (long long)sqrt((double)want);
    while (r > 0 && r * r >= want) r--;
    while (r * r < want) r++;
    int c = k;
    while (c < n && far[c] <= r * r) c++;
    *reached = c;
    free(far);
    return r;
}

int main(void) {
    int n, k;
    long long px, py;
    if (scanf("%d %d %lld %lld", &n, &k, &px, &py) != 4) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    int reached;
    long long r = shortest_rope(n, px, py, x, y, k, &reached);
    printf("%lld %d\n", r, reached);
    free(x);
    free(y);
    return 0;
}
