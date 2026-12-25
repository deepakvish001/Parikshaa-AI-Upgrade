#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return (a > b) - (a < b);
}

static long long* table[11][11];
static int sizes[11][11];

/* Returns a new array with the values in order and writes how many into count. */
long long* all_values(const char* slip, int* count) {
    long long nums[11];
    char signs[11];
    int m = 0;
    long long now = 0;
    for (const char* c = slip; *c; c++) {
        if (*c >= '0' && *c <= '9') now = now * 10 + (*c - '0');
        else {
            nums[m] = now;
            signs[m] = *c;
            m++;
            now = 0;
        }
    }
    nums[m++] = now;
    for (int i = 0; i < m; i++) {
        table[i][i] = (long long*)malloc(sizeof(long long));
        table[i][i][0] = nums[i];
        sizes[i][i] = 1;
    }
    for (int width = 2; width <= m; width++) {
        for (int i = 0; i + width <= m; i++) {
            int j = i + width - 1, size = 0, at = 0;
            for (int k = i; k < j; k++) size += sizes[i][k] * sizes[k + 1][j];
            table[i][j] = (long long*)malloc(size * sizeof(long long));
            sizes[i][j] = size;
            for (int k = i; k < j; k++) {
                for (int x = 0; x < sizes[i][k]; x++) {
                    for (int y = 0; y < sizes[k + 1][j]; y++) {
                        long long a = table[i][k][x], b = table[k + 1][j][y];
                        table[i][j][at++] = signs[k] == '+' ? a + b : signs[k] == '-' ? a - b : a * b;
                    }
                }
            }
        }
    }
    *count = sizes[0][m - 1];
    qsort(table[0][m - 1], *count, sizeof(long long), by_value);
    return table[0][m - 1];
}

int main(void) {
    char slip[64];
    if (scanf("%63s", slip) != 1) return 0;
    int count;
    long long* values = all_values(slip, &count);
    for (int i = 0; i < count; i++) printf("%lld%c", values[i], i + 1 < count ? ' ' : '\n');
    return 0;
}
