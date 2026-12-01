#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* cnt[c] = how many fields of the window a[l..r] grow crop c (crop codes are 1..10^5) */
    int *cnt = calloc(100001, sizeof(int));
    int kinds = 0, best = n + 1, l = 0;
    for (int r = 0; r < n; r++) {
        if (++cnt[a[r]] == 1) kinds++;
        /* while a[l..r] has at least k crops: record it, then drop field l */
        while (kinds >= k) {
            if (r - l + 1 < best) best = r - l + 1;
            if (--cnt[a[l]] == 0) kinds--;
            l++;
        }
    }
    printf("%d\n", best <= n ? best : -1);
    free(cnt);
    free(a);
    return 0;
}
