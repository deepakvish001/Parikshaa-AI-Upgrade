#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* h[1..n] houses, parent[2..n]. Returns the pole and writes the difference. */
int best_cut(int n, const int* h, const int* parent, long long* diff) {
    long long* below = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 1; i <= n; i++) below[i] = h[i];
    for (int i = n; i >= 2; i--) below[parent[i]] += below[i];
    long long total = below[1];
    int pole = 2;
    *diff = llabs(total - 2 * below[2]);
    for (int i = 2; i <= n; i++) {
        long long d = llabs(total - 2 * below[i]);
        if (d < *diff) { pole = i; *diff = d; }
    }
    free(below);
    return pole;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* h = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &h[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    long long diff;
    int pole = best_cut(n, h, parent, &diff);
    printf("%d %lld\n", pole, diff);
    free(h);
    free(parent);
    return 0;
}
