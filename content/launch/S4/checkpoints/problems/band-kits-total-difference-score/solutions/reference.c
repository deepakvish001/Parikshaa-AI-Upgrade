#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long total_difference(int n, int m, const int* w, const int* kit) {
    long long total = 0;
    for (int b = 0; b < m; b++) {
        long long c = 0;
        for (int i = 0; i < n; i++) c += (kit[i] >> b) & 1;
        total += w[b] * c * (n - c);
    }
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* w = (int*)malloc(m * sizeof(int));
    int* kit = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d", &w[i]);
    for (int i = 0; i < n; i++) scanf("%d", &kit[i]);
    printf("%lld\n", total_difference(n, m, w, kit));
    free(w);
    free(kit);
    return 0;
}
