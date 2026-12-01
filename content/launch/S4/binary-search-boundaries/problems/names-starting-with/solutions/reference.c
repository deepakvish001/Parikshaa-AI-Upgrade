#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Every name has at most 10 letters, so each fits in 11 chars with its '\0'. */
static char a[100000][11];

/* first true: the first index whose name is >= key (n if none) */
static int first_at_least(int n, const char *key) {
    int lo = 0, hi = n - 1, ans = n;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (strcmp(a[mid], key) >= 0) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    return ans;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", a[i]);
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    char p[11], end[12];
    while (q--) {
        scanf("%10s", p);
        size_t m = strlen(p);
        memcpy(end, p, m);
        end[m] = '{';   /* '{' is the character right after 'z' */
        end[m + 1] = '\0';
        int cnt = first_at_least(n, end) - first_at_least(n, p);
        len += (size_t)sprintf(out + len, "%d\n", cnt);
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
