#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Read row by row with the cycle 2k - 2: row r holds the positions r, r + cycle, r + 2 cycle, ...,
   and a middle row also holds cycle - r, 2 cycle - r, ... in between. */
int main(void) {
    static char s[800005], out[800005];
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long k;
        scanf("%lld %800000s", &k, s);
        int n = (int)strlen(s);
        if (k == 1 || k >= n) {
            puts(s);
            continue;
        }
        int K = (int)k, cycle = 2 * K - 2, len = 0;
        for (int r = 0; r < K; r++) {
            for (int j = r; j < n; j += cycle) {
                out[len++] = s[j];
                int mid = j + cycle - 2 * r;   /* the climbing-back position in the same cycle */
                if (r > 0 && r < K - 1 && mid < n) out[len++] = s[mid];
            }
        }
        out[len] = '\0';
        puts(out);
    }
    return 0;
}
