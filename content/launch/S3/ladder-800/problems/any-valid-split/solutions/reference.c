#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long *left = malloc(sizeof(long long) * 100005);
    while (t--) {
        long long n, d;
        if (scanf("%lld %lld", &n, &d) != 2) break;
        long long total = n * (n + 1) / 2;
        if (d > total || (total + d) % 2 != 0) {
            printf("-1\n");
            continue;
        }
        long long rest = (total + d) / 2;
        int k = 0;
        for (long long w = n; w >= 1; w--) {
            if (w <= rest) {
                left[k++] = w;
                rest -= w;
            }
        }
        printf("%d\n", k);
        for (int i = 0; i < k; i++) printf(i ? " %lld" : "%lld", left[i]);
        printf("\n");
    }
    free(left);
    return 0;
}
