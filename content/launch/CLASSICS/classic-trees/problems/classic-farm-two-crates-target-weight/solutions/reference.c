#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Nodes 1..n, root 1, 0 means no child. Write the pair into light and heavy, or 0 and 0. */
void two_crates(int n, const int* val, const int* left, const int* right, long long k, int* light, int* heavy) {
    *light = 0;
    *heavy = 0;
    int* lo = (int*)malloc((n + 1) * sizeof(int));
    int* hi = (int*)malloc((n + 1) * sizeof(int));
    int a = 0, b = 0;
    for (int x = 1; x; x = left[x]) lo[a++] = x;
    for (int x = 1; x; x = right[x]) hi[b++] = x;
    while (val[lo[a - 1]] < val[hi[b - 1]]) {
        long long total = (long long)val[lo[a - 1]] + val[hi[b - 1]];
        if (total == k) {
            *light = val[lo[a - 1]];
            *heavy = val[hi[b - 1]];
            break;
        }
        if (total < k) {
            for (int x = right[lo[--a]]; x; x = left[x]) lo[a++] = x;
        } else {
            for (int x = left[hi[--b]]; x; x = right[x]) hi[b++] = x;
        }
    }
    free(lo);
    free(hi);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    int* val = (int*)calloc(3 * (n + 1), sizeof(int));
    int *left = val + n + 1, *right = left + n + 1;
    for (int i = 1; i <= n; i++) scanf("%d %d %d", &val[i], &left[i], &right[i]);
    int light, heavy;
    two_crates(n, val, left, right, k, &light, &heavy);
    printf("%d %d\n", light, heavy);
    return 0;
}
