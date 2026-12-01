#include <stdio.h>

static long long a[2000];

/* Linear search from box 0. Stop at the FIRST match and give its position (box + 1). */
int find_ticket(const long long *a, int n, long long x) {
    for (int i = 0; i < n; i++) {
        if (a[i] == x) return i + 1;
    }
    /* Only after the loop: every box was checked and none matched. */
    return -1;
}

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    scanf("%d", &q);
    while (q--) {
        long long x;
        scanf("%lld", &x);
        printf("%d\n", find_ticket(a, n, x));
    }
    return 0;
}
