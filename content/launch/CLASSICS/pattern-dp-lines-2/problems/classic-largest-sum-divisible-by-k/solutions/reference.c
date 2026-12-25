#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_sum(int k, int n, const int* a) {
    long long best[50], next[50];
    for (int r = 0; r < k; r++) best[r] = r == 0 ? 0 : -1;
    for (int i = 0; i < n; i++) {
        for (int r = 0; r < k; r++) next[r] = best[r];
        for (int r = 0; r < k; r++) {
            if (best[r] < 0) continue;
            long long s = best[r] + a[i];
            if (s > next[s % k]) next[s % k] = s;
        }
        for (int r = 0; r < k; r++) best[r] = next[r];
    }
    return best[0];
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", best_sum(k, n, a));
    free(a);
    return 0;
}
