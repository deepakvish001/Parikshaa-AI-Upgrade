#include <stdio.h>

/* Good numbers length by length, in 2 arrays that swap roles; at most 512 good numbers
   share a length below 10^9. 10 * x + d can pass 2^31, so long long. */
static long long cur[2048], nxt[2048];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char out[32000];
    int pos = 0;
    while (t--) {
        long long n;
        int a, b;
        if (scanf("%lld %d %d", &n, &a, &b) != 3) return 0;
        long long count = 0;
        int cn = 1;
        cur[0] = 0;
        while (cn > 0) {
            int nn = 0;
            for (int i = 0; i < cn; i++) {
                long long y1 = 10 * cur[i] + a, y2 = 10 * cur[i] + b;
                if (y1 <= n) { count++; nxt[nn++] = y1; }
                if (y2 <= n) { count++; nxt[nn++] = y2; }
            }
            for (int i = 0; i < nn; i++) cur[i] = nxt[i];
            cn = nn;
        }
        pos += sprintf(out + pos, "%lld\n", count);
    }
    fwrite(out, 1, pos, stdout);
    return 0;
}
