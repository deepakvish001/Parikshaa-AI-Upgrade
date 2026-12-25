#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int gcd_of(int a, int b) {
    while (b) {
        int t = a % b;
        a = b;
        b = t;
    }
    return a;
}

static long long count_of[501][500];
static long long* by[501][501];
/* Returns the number of pairs that share at least one day. */
long long clashing_pairs(int n, const int* period, const int* start) {
    static int has[501];
    for (int i = 0; i < n; i++) {
        has[period[i]] = 1;
        count_of[period[i]][start[i]]++;
    }
    int used[500], size = 0;
    long long total = 0;
    for (int p = 1; p <= 500; p++) {
        if (!has[p]) continue;
        used[size++] = p;
        for (int s = 0; s < p; s++) total += count_of[p][s] * (count_of[p][s] - 1) / 2;
        for (int g = 1; g <= p; g++) {
            if (p % g) continue;
            by[p][g] = (long long*)calloc(g, sizeof(long long));
            for (int s = 0; s < p; s++) by[p][g][s % g] += count_of[p][s];
        }
    }
    for (int i = 0; i < size; i++) {
        for (int j = i + 1; j < size; j++) {
            int p = used[i], q = used[j], g = gcd_of(p, q);
            for (int r = 0; r < g; r++) total += by[p][g][r] * by[q][g][r];
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* period = (int*)malloc(n * sizeof(int));
    int* start = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &period[i], &start[i]);
    printf("%lld\n", clashing_pairs(n, period, start));
    free(period);
    free(start);
    return 0;
}
