#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LIMIT 100

static int common(int x, int y) {
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    return x;
}

/* Job i has period p[i] and first minute a[i]. Returns the number of colliding pairs. */
long long colliding_pairs(int n, const int* p, const int* a) {
    static long long cnt[LIMIT + 1][LIMIT];
    for (int i = 0; i < n; i++) cnt[p[i]][a[i] % p[i]]++;
    long long total = 0;
    for (int x = 1; x <= LIMIT; x++) {
        for (int r = 0; r < x; r++) total += cnt[x][r] * (cnt[x][r] - 1) / 2;
        for (int y = x + 1; y <= LIMIT; y++) {
            int g = common(x, y);
            long long left[LIMIT] = {0}, right[LIMIT] = {0};
            for (int r = 0; r < x; r++) left[r % g] += cnt[x][r];
            for (int r = 0; r < y; r++) right[r % g] += cnt[y][r];
            for (int r = 0; r < g; r++) total += left[r] * right[r];
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", colliding_pairs(n, p, a));
    return 0;
}
