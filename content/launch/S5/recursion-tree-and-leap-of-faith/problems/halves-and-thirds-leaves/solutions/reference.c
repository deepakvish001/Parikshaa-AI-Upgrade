#include <stdio.h>

/* At most about 1.7 * 10^6 leaves for one n, so int is enough. The depth is at most 28. */
int count_leaves(int n) {
    /* Base case: a group of 0 or 1 students cannot split. It is one leaf. */
    if (n <= 1) return 1;
    /* Leap of faith: the leaves of this group are the leaves of its two parts. */
    return count_leaves(n / 2) + count_leaves(n / 3);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        printf("%d\n", count_leaves(n));
    }
    return 0;
}
