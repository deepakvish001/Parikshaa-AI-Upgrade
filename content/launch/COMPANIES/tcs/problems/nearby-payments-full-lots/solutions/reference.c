#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_pairs(int n, int w, int d, const int* amount) {
    int* seen = (int*)calloc(d, sizeof(int));
    long long total = 0;
    for (int j = 0; j < n; j++) {
        if (j > w) seen[amount[j - w - 1] % d]--;
        int r = amount[j] % d;
        total += seen[(d - r) % d];
        seen[r]++;
    }
    free(seen);
    return total;
}

int main(void) {
    int n, w, d;
    if (scanf("%d %d %d", &n, &w, &d) != 3) return 0;
    int* amount = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &amount[i]);
    printf("%lld\n", count_pairs(n, w, d, amount));
    free(amount);
    return 0;
}
