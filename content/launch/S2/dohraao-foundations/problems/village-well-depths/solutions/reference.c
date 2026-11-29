#include <stdio.h>
#include <stdlib.h>

#define MAX_DEPTH 1000000

/* cnt[v]: how many wells of depth v we have already walked past in this test. */
static int cnt[MAX_DEPTH + 1];

static long long count_pairs(const int *depths, int n, long long d) {
    long long ans = 0;
    for (int k = 0; k < n; k++) {
        int x = depths[k];
        long long need = d - x;
        if (need >= 0 && need <= MAX_DEPTH) ans += cnt[need];
        cnt[x] += 1;
    }
    for (int k = 0; k < n; k++) cnt[depths[k]] = 0; /* reset only the touched boxes */
    return ans;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int *depths = malloc(sizeof(int) * 200000);
    while (t--) {
        int n;
        long long d;
        scanf("%d %lld", &n, &d);
        for (int k = 0; k < n; k++) scanf("%d", &depths[k]);
        printf("%lld\n", count_pairs(depths, n, d));
    }
    free(depths);
    return 0;
}
