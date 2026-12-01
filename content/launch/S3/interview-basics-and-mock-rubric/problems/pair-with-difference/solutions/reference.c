#include <stdio.h>
#include <stdlib.h>

/* Sort, group equal balances, 1 pointer for the group vals[i] + k. long long throughout. */
static int cmp(const void *p, const void *q) {
    long long x = *(const long long *)p, y = *(const long long *)q;
    return (x > y) - (x < y);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long *a = malloc(sizeof(long long) * n);
    long long *vals = malloc(sizeof(long long) * n);
    long long *cnts = malloc(sizeof(long long) * n);
    for (int i = 0; i < n; i++)
        if (scanf("%lld", &a[i]) != 1) return 0;
    qsort(a, n, sizeof(long long), cmp);
    int g = 0;
    for (int i = 0; i < n; i++) {
        if (g > 0 && vals[g - 1] == a[i]) cnts[g - 1]++;
        else {
            vals[g] = a[i];
            cnts[g] = 1;
            g++;
        }
    }
    long long ans = 0;
    int j = 0;
    for (int i = 0; i < g; i++) {
        long long c = cnts[i];
        if (k == 0) {
            ans += c * (c - 1) / 2;
        } else {
            long long target = vals[i] + k;
            while (j < g && vals[j] < target) j++;
            if (j < g && vals[j] == target) ans += c * cnts[j];
        }
    }
    printf("%lld\n", ans);
    free(a);
    free(vals);
    free(cnts);
    return 0;
}
