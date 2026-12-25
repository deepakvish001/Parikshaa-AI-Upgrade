#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int heavier_first(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x < y) - (x > y);
}

long long min_bag_charge(int *w, int n, int limit) {
    qsort(w, n, sizeof(int), heavier_first);
    int *alone = malloc(n * sizeof(int));
    int top = 0;
    long long charge = 0;
    for (int i = 0; i < n; i++) {
        if (top > 0 && alone[top - 1] + w[i] <= limit) {
            top--;
        } else {
            alone[top++] = w[i];
            charge += w[i];
        }
    }
    free(alone);
    return charge;
}

int main(void) {
    int n, limit;
    if (scanf("%d %d", &n, &limit) != 2) return 0;
    int *w = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) if (scanf("%d", &w[i]) != 1) return 0;
    printf("%lld\n", min_bag_charge(w, n, limit));
    free(w);
    return 0;
}
