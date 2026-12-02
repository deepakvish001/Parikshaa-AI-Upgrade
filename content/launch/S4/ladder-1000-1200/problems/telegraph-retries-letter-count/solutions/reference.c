#include <stdio.h>
#include <string.h>

static char s[200005];
static int stop_at[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, m;
        scanf("%d %d %200004s", &n, &m, s);
        for (int k = 0; k <= n; k++) stop_at[k] = 0;
        for (int i = 0; i < m; i++) {
            int k;
            scanf("%d", &k);
            stop_at[k]++;
        }
        /* Letter k is tapped in the final try and in every failed try with p >= k. */
        long long total[26];
        memset(total, 0, sizeof total);
        long long run = 1;
        for (int k = n; k >= 1; k--) {
            run += stop_at[k];
            total[s[k - 1] - 'a'] += run;
        }
        for (int c = 0; c < 26; c++) printf("%lld%c", total[c], c == 25 ? '\n' : ' ');
    }
    return 0;
}
