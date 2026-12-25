#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

/* Returns the number of picks with a[i] + b[j] + c[k] + d[l] == 0. */
long long count_choices(int n, const int* a, const int* b, const int* c, const int* d) {
    int m = n * n;
    int* left = (int*)malloc(m * sizeof(int));
    int* right = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            left[i * n + j] = a[i] + b[j];
            right[i * n + j] = -c[i] - d[j];
        }
    }
    qsort(left, m, sizeof(int), by_value);
    qsort(right, m, sizeof(int), by_value);
    long long total = 0;
    int i = 0, j = 0;
    while (i < m && j < m) {
        if (left[i] < right[j]) i++;
        else if (left[i] > right[j]) j++;
        else {
            int value = left[i];
            long long p = 0, q = 0;
            while (i < m && left[i] == value) i++, p++;
            while (j < m && right[j] == value) j++, q++;
            total += p * q;
        }
    }
    free(left);
    free(right);
    return total;
}

int main(void) {
    static int rounds[4][1000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int r = 0; r < 4; r++)
        for (int i = 0; i < n; i++) scanf("%d", &rounds[r][i]);
    printf("%lld\n", count_choices(n, rounds[0], rounds[1], rounds[2], rounds[3]));
    return 0;
}
