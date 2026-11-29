#include <stdio.h>

#define MAXP 1000

/* Fix the middle item j and the last item k; the first item i < j must have
   price need = T - a[j] - a[k]. cnt[p] counts the items before j with price p. */
long long count_hampers(const int *a, int n, int t) {
    long long cnt[MAXP + 1] = {0};
    long long total = 0;
    for (int j = 0; j < n; j++) {
        for (int k = j + 1; k < n; k++) {
            int need = t - a[j] - a[k];
            if (need >= 0 && need <= MAXP) total += cnt[need];
        }
        cnt[a[j]]++;
    }
    return total;
}

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int a[300];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_hampers(a, n, t));
    return 0;
}
