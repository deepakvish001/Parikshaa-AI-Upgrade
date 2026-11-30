#include <stdio.h>

static long long a[2000];

/* Return the position (1 for box 0, 2 for box 1, ...) of the FIRST coupon in a
   with number x, or -1 if no coupon has it. */
int find_ticket(const long long *a, int n, long long x) {
    /* TODO: your code here */
    return 0;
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
