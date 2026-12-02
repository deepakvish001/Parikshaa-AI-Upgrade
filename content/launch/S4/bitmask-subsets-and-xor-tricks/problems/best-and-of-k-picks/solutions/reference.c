#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int *a = malloc(sizeof(int) * (size_t)n);
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* Greedy from the top bit: keep bit b if at least k packets contain ans | (1 << b). */
    int ans = 0;
    for (int b = 29; b >= 0; b--) {
        int cand = ans | (1 << b);
        int cnt = 0;
        for (int i = 0; i < n; i++)
            if ((a[i] & cand) == cand) cnt++;
        if (cnt >= k) ans = cand;
    }
    printf("%d\n", ans);
    free(a);
    return 0;
}
