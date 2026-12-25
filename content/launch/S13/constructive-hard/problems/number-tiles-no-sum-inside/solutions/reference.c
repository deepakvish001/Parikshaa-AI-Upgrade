#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes a safe set with at least n / (k + 1) numbers into chosen and returns its size. */
int safe_tiles(int n, int k, const int* tiles, int* chosen) {
    const long long P = 2147483647LL;
    long long parts = k * k - 1, r = 1001999;
    while (1) {
        r = r * 48271 % P;
        int taken = 0;
        for (int i = 0; i < n; i++) {
            long long rest = tiles[i] * r % P;
            if (P < rest * parts && rest * parts < k * P) chosen[taken++] = tiles[i];
        }
        if (taken * (k + 1) >= n) return taken;
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* tiles = (int*)malloc(n * sizeof(int));
    int* chosen = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &tiles[i]);
    int taken = safe_tiles(n, k, tiles, chosen);
    printf("%d\n", taken);
    for (int i = 0; i < taken; i++) printf("%d%c", chosen[i], i + 1 < taken ? ' ' : '\n');
    free(tiles);
    free(chosen);
    return 0;
}
