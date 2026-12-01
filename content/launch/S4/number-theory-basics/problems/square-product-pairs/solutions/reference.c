#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    int mx = 1;
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
        if (a[i] > mx) mx = a[i];
    }
    int *spf = calloc((size_t)mx + 1, sizeof(int));   /* smallest prime factor */
    for (int i = 2; i <= mx; i++) {
        if (spf[i]) continue;
        for (long long j = i; j <= mx; j += i)
            if (!spf[j]) spf[j] = i;
    }
    int *cnt = calloc((size_t)mx + 1, sizeof(int));
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        int core = 1, y = a[i];
        while (y > 1) {
            int p = spf[y], e = 0;
            while (y % p == 0) {
                y /= p;
                e++;
            }
            if (e % 2 == 1) core *= p;
        }
        pairs += cnt[core];
        cnt[core]++;
    }
    printf("%lld\n", pairs);
    free(a);
    free(spf);
    free(cnt);
    return 0;
}
