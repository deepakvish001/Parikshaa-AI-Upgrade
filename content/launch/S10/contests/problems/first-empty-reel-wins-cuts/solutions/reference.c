#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int winning_cuts(int n, int k, const int* a) {
    int short_reels = 0;
    for (int i = 0; i < n; i++)
        if (a[i] <= k) short_reels++;
    if (short_reels > 0) return short_reels;
    long long size = (long long)k + 1, total = 0;
    for (int i = 0; i < n; i++) total ^= a[i] % size;
    int good = 0;
    if (total != 0) {
        for (int i = 0; i < n; i++) {
            long long value = a[i] % size;
            long long target = value ^ total;
            if (target < value || (target <= k && a[i] - size > k)) good++;
        }
    }
    return good;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", winning_cuts(n, k, a));
    free(a);
    return 0;
}
