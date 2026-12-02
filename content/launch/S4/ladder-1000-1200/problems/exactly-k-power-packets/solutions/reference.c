#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, k;
        scanf("%lld %lld", &n, &k);
        long long cnt[31], have = 0;
        for (int j = 0; j < 31; j++) {
            cnt[j] = (n >> j) & 1;
            have += cnt[j];
        }
        /* Fewest packets = the set bits of n; most packets = n packets of 1 gram. */
        if (k < have || k > n) {
            printf("NO\n");
            continue;
        }
        long long need = k - have;
        /* Split from the top down, many packets at once. */
        for (int j = 30; j >= 1 && need > 0; j--) {
            long long x = cnt[j] < need ? cnt[j] : need;
            cnt[j] -= x;
            cnt[j - 1] += 2 * x;
            need -= x;
        }
        int m = 0;
        for (int j = 0; j < 31; j++)
            if (cnt[j] > 0) m++;
        printf("YES\n%d\n", m);
        for (int j = 0; j < 31; j++)
            if (cnt[j] > 0) printf("%lld %lld\n", 1LL << j, cnt[j]);
    }
    return 0;
}
