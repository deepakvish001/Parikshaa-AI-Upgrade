#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int all_and = 0, seen = 0, more = 0;
    for (int i = 0; i < n; i++) {
        int m;
        scanf("%d", &m);
        if (i == 0) all_and = m; /* start from a real user, not from 0 */
        all_and &= m;
        more |= seen & m; /* features that at least 2 users have */
        seen |= m;        /* features that at least 1 user has */
    }
    int once = seen & ~more;
    /* Count the set bits of once: x & (x - 1) clears the lowest set bit each time. */
    int count = 0;
    while (once != 0) {
        once &= once - 1;
        count++;
    }
    printf("%d %d %d\n", all_and, seen, count);
    return 0;
}
