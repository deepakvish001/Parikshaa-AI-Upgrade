#include <stdio.h>

static int d[1000002];

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    /* Planks are 1-based. d has boxes 0..n + 1, because a painter with r = n writes to d[n + 1]. */
    for (int j = 0; j < m; j++) {
        int l, r;
        scanf("%d %d", &l, &r);
        d[l] += 1;     /* one more coat starts at plank l */
        d[r + 1] -= 1; /* and stops after plank r */
    }
    /* The running sum of d is the number of coats on each plank. */
    int cur = 0, ans = 0;
    for (int i = 1; i <= n; i++) {
        cur += d[i];
        if (cur >= k) ans += 1; /* at least k coats, not exactly k */
    }
    printf("%d\n", ans);
    return 0;
}
