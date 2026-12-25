#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE (-1000000000000000000LL)

static long long levels[58][50][50];

static void join(int k, const long long* row, long long matrix[50][50], long long cap, long long* out) {
    for (int c = 0; c < k; c++) out[c] = NONE;
    for (int m = 0; m < k; m++) {
        if (row[m] < 0) continue;
        for (int c = 0; c < k; c++) {
            if (matrix[m][c] < 0) continue;
            long long sum = row[m] + matrix[m][c];
            if (sum > cap) sum = cap;
            if (sum > out[c]) out[c] = sum;
        }
    }
}

/* paths is m*3: u v w, plots numbered from 1. */
long long fewest_paths(int k, int m, const long long* paths, long long target) {
    for (int i = 0; i < k; i++)
        for (int j = 0; j < k; j++) levels[0][i][j] = NONE;
    for (int i = 0; i < m; i++) {
        long long u = paths[3 * i] - 1, v = paths[3 * i + 1] - 1, w = paths[3 * i + 2];
        if (w > target) w = target;
        if (w > levels[0][u][v]) levels[0][u][v] = w;
    }
    for (int level = 1; level < 57; level++)
        for (int i = 0; i < k; i++) join(k, levels[level - 1][i], levels[level - 1], target, levels[level][i]);
    long long row[50], longer[50];
    for (int i = 0; i < k; i++) row[i] = i == 0 ? 0 : NONE;
    long long walked = 0;
    for (int j = 56; j >= 0; j--) {
        join(k, row, levels[j], target, longer);
        long long most = NONE;
        for (int i = 0; i < k; i++)
            if (longer[i] > most) most = longer[i];
        if (most < target) {
            memcpy(row, longer, sizeof(row[0]) * k);
            walked += 1LL << j;
        }
    }
    return walked == (1LL << 57) - 1 ? -1 : walked + 1;
}

int main(void) {
    int k, m;
    long long target;
    if (scanf("%d %d %lld", &k, &m, &target) != 3) return 0;
    long long* paths = (long long*)malloc(3 * m * sizeof(long long));
    for (int i = 0; i < 3 * m; i++) scanf("%lld", &paths[i]);
    printf("%lld\n", fewest_paths(k, m, paths, target));
    free(paths);
    return 0;
}
