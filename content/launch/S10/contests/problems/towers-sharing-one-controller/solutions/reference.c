#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int common_of(int x, int y) {
    while (y != 0) {
        int t = x % y;
        x = y;
        y = t;
    }
    return x;
}

/* Writes the longest good stretch and the number of good stretches. */
void shared_groups(int n, const int* a, int* longest, long long* total) {
    int* table[17];
    int levels = 1;
    table[0] = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) table[0][i] = a[i];
    for (int half = 1; 2 * half <= n; half *= 2) {
        table[levels] = (int*)malloc(n * sizeof(int));
        for (int i = 0; i + 2 * half <= n; i++) table[levels][i] = common_of(table[levels - 1][i], table[levels - 1][i + half]);
        levels++;
    }
    int left = 0;
    *longest = 0;
    *total = 0;
    for (int right = 0; right < n; right++) {
        int len;
        while (1) {
            len = right - left + 1;
            int k = 0;
            while ((2 << k) <= len) k++;
            if (common_of(table[k][left], table[k][right - (1 << k) + 1]) >= len) break;
            left++;
        }
        *total += len;
        if (len > *longest) *longest = len;
    }
    for (int k = 0; k < levels; k++) free(table[k]);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int longest;
    long long total;
    shared_groups(n, a, &longest, &total);
    printf("%d %lld\n", longest, total);
    free(a);
    return 0;
}
