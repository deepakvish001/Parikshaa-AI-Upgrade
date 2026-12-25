#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int biggest_team(int n, const int* lo, const int* hi) {
    int* change = (int*)calloc(n + 2, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (lo[i] <= n) {
            change[lo[i]]++;
            change[(hi[i] < n ? hi[i] : n) + 1]--;
        }
    }
    int willing = 0, best = 0;
    for (int k = 1; k <= n; k++) {
        willing += change[k];
        if (willing >= k) best = k;
    }
    free(change);
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* lo = (int*)malloc(n * sizeof(int));
    int* hi = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &lo[i], &hi[i]);
    printf("%d\n", biggest_team(n, lo, hi));
    free(lo);
    free(hi);
    return 0;
}
