#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int larger_first(const void* a, const void* b) {
    return *(const int*)b - *(const int*)a;
}

long long total_colours(int n, const int* a) {
    const long long MOD = 1000000007LL;
    int vec[30] = {0};
    int where[30] = {0};
    int order[30];
    long long total = 0;
    for (int r = 1; r <= n; r++) {
        int x = a[r - 1], at = r;
        while (x) {
            int bit = 31 - __builtin_clz(x);
            if (!vec[bit]) {
                vec[bit] = x;
                where[bit] = at;
                break;
            }
            if (where[bit] < at) {
                int v = vec[bit]; vec[bit] = x; x = v;
                int w = where[bit]; where[bit] = at; at = w;
            }
            x ^= vec[bit];
        }
        int size = 0;
        for (int b = 0; b < 30; b++)
            if (where[b]) order[size++] = where[b];
        qsort(order, size, sizeof(int), larger_first);
        long long part = 0, previous = r, ways = 1;
        for (int k = 0; k < size; k++) {
            part += (previous - order[k]) * ways;
            previous = order[k];
            ways *= 2;
        }
        part += previous * ways;
        total = (total + part % MOD) % MOD;
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", total_colours(n, a));
    free(a);
    return 0;
}
