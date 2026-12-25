#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int possible(int n, int k, const int* t, int v) {
    int now = 0, old = 0, low = 0;
    for (int j = 0; j < n; j++) {
        now += t[j] >= v ? 1 : -2;
        if (j >= k) {
            old += t[j - k] >= v ? 1 : -2;
            if (old < low) low = old;
        }
        if (j >= k - 1 && now >= low) return 1;
    }
    return 0;
}

int heat_level(int n, int k, const int* t) {
    int lo = 1, hi = 1000000;
    while (lo < hi) {
        int mid = (lo + hi + 1) / 2;
        if (possible(n, k, t, mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    printf("%d\n", heat_level(n, k, t));
    free(t);
    return 0;
}
