#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_key(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

/* Writes the number of shapes into *shapes and the size of the most common one into *best. */
void count_shapes(int n, const int* p, int m, int* shapes, int* best) {
    static int before[100000], after[100000], last[100001];
    static long long powers[2][100001], keys[100000];
    for (int v = 0; v <= 100000; v++) last[v] = -1;
    for (int i = 0; i < n; i++) {
        before[i] = after[i] = -1;
        if (last[p[i]] >= 0) before[i] = last[p[i]], after[last[p[i]]] = i;
        last[p[i]] = i;
    }
    const long long mods[2] = {998244353, 1004535809}, bases[2] = {135791, 246809};
    long long total[2] = {0, 0};
    for (int k = 0; k < 2; k++) {
        powers[k][0] = 1;
        for (int i = 1; i <= n; i++) powers[k][i] = powers[k][i - 1] * bases[k] % mods[k];
    }
    for (int j = 0; j < m; j++)
        if (before[j] >= 0)
            for (int k = 0; k < 2; k++) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
    for (int l = 0; l + m <= n; l++) {
        long long first = total[0] * powers[0][n - l] % mods[0];
        long long second = total[1] * powers[1][n - l] % mods[1];
        keys[l] = first << 31 | second;
        if (l + m == n) break;
        int x = after[l], j = l + m;
        for (int k = 0; k < 2; k++) {
            if (x >= 0 && x < j) total[k] = (total[k] - (x - l) * powers[k][x] % mods[k] + mods[k]) % mods[k];
            if (before[j] > l) total[k] = (total[k] + (j - before[j]) * powers[k][j]) % mods[k];
        }
    }
    int size = n - m + 1, run = 0;
    qsort(keys, size, sizeof(long long), by_key);
    *shapes = 0;
    *best = 0;
    for (int i = 0; i < size; i++) {
        run++;
        if (i + 1 == size || keys[i + 1] != keys[i]) {
            (*shapes)++;
            if (run > *best) *best = run;
            run = 0;
        }
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &p[i]);
    int shapes, best;
    count_shapes(n, p, m, &shapes, &best);
    printf("%d %d\n", shapes, best);
    free(p);
    return 0;
}
