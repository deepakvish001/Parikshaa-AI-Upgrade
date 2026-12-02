#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        /* cnt[b] = how many codes seen so far have bit length b (b = 0 only for the code 0). */
        long long cnt[32] = {0};
        long long ans = 0; /* up to about 2 * 10^10: needs 64 bits */
        for (int i = 0; i < n; i++) {
            long long x;
            scanf("%lld", &x);
            int b = 0;
            while (x > 0) { /* bit length: how many halvings until 0 */
                x >>= 1;
                b++;
            }
            ans += cnt[b];
            cnt[b]++;
        }
        printf("%lld\n", ans);
    }
    return 0;
}
