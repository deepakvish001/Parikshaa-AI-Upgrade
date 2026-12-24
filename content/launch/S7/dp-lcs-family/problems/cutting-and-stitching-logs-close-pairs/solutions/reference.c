#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int close_pairs(const char* a, const char* b, int d) {
    int n = strlen(a), width = 2 * d + 1;
    int row[2][50] = {{0}};
    for (int i = 1; i <= n; i++) {
        int* prev = row[(i - 1) & 1];
        int* cur = row[i & 1];
        int left = prev[0];
        for (int k = 0; k < width; k++) {
            int j = i - d + k;
            if (prev[k + 1] > left) left = prev[k + 1];
            if (j > 0 && j <= n && b[j - 1] == a[i - 1] && prev[k] >= left) left = prev[k] + 1;
            cur[k] = left;
        }
        cur[width] = left;
    }
    return row[n & 1][d];
}

int main(void) {
    static char a[50010], b[50010];
    int d;
    if (scanf("%50009s %50009s %d", a, b, &d) != 3) return 0;
    printf("%d\n", close_pairs(a, b, d));
    return 0;
}
