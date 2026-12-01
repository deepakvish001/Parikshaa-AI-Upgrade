#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char s[100005], p[100005];
static int n, m, *when;

/* After the first k wipes, can p still be read from the letters that are left? */
static int hidden(int k) {
    int j = 0;
    for (int i = 0; i < n; i++) {
        if (when[i] > k && s[i] == p[j]) {
            j++;
            if (j == m) return 1;
        }
    }
    return 0;
}

int main(void) {
    int r;
    if (scanf("%100000s %100000s %d", s, p, &r) != 3) return 0;
    n = (int)strlen(s);
    m = (int)strlen(p);
    when = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) when[i] = r + 1;
    for (int t = 1; t <= r; t++) {
        int pos;
        scanf("%d", &pos);
        when[pos - 1] = t;
    }
    int lo = 0, hi = r, ans = -1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (hidden(mid)) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    printf("%d\n", ans);
    free(when);
    return 0;
}
