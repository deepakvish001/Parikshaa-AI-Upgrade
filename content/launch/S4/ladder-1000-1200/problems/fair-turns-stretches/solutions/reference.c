#include <stdio.h>
#include <stdlib.h>

/* bal[i] = (Ramu's kilos) - (Shamu's kilos) over sacks 1..i, bal[0] = 0. Sacks l..r are fair
   exactly when bal[r] == bal[l - 1]. Sort the n + 1 balances; a run of g equal values gives
   g * (g - 1) / 2 fair stretches. */
static long long bal[200005];

static int cmp(const void *x, const void *y) {
    long long a = *(const long long *)x, b = *(const long long *)y;
    return (a > b) - (a < b);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    bal[0] = 0;
    for (int i = 1; i <= n; i++) {
        long long x;
        scanf("%lld", &x);
        bal[i] = bal[i - 1] + ((i % 2 == 1) ? x : -x);
    }
    qsort(bal, n + 1, sizeof(long long), cmp);
    long long ans = 0;
    int i = 0;
    while (i <= n) {
        int j = i;
        while (j <= n && bal[j] == bal[i]) j++;
        long long g = j - i;
        ans += g * (g - 1) / 2;
        i = j;
    }
    printf("%lld\n", ans);
    return 0;
}
