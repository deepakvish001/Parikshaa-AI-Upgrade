#include <stdio.h>

/* long long values and differences; the loop runs while i + 1 < k with a signed k. */
int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    static long long a[60000];
    for (int j = 0; j < q; j++) {
        int k;
        if (scanf("%d", &k) != 1) return 0;
        for (int i = 0; i < k; i++)
            if (scanf("%lld", &a[i]) != 1) return 0;
        long long best = 0;
        for (int i = 0; i + 1 < k; i++) {
            long long d = a[i + 1] - a[i];
            if (d < 0) d = -d;
            if (d > best) best = d;
        }
        printf("%lld\n", best);
    }
    return 0;
}
