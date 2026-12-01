#include <stdio.h>

static int a[50002];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d", &a[i]); /* 1-based: a[1..n] */
    int ans = 0; /* 0 means "no step down": the list is non-decreasing */
    for (int i = 1; i < n; i++) {
        if (a[i] > a[i + 1]) { /* strictly greater: equal neighbours are fine */
            ans = i;
            break; /* the first step down is the answer */
        }
    }
    printf("%d\n", ans);
    return 0;
}
