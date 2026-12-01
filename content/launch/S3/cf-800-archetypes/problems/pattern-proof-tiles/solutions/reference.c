#include <stdio.h>

/* ways(k) = ways(k - 1) + 2 * ways(k - 2); ways(60) is about 7.7 * 10^17: long long. */
int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char out[4096];
    int pos = 0;
    while (t--) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        long long prev2 = 1, prev1 = 1;
        for (int k = 2; k <= n; k++) {
            long long cur = prev1 + 2 * prev2;
            prev2 = prev1;
            prev1 = cur;
        }
        pos += sprintf(out + pos, "%lld\n", prev1);
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
