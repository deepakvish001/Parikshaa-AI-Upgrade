#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* n is already read */

    /* this runs, but gives a Wrong Answer: it has an off-by-one bug and a type bug. Fix both. */
    int total = 0;
    for (int i = 1; i < n; i++) {
        total += i;
    }
    printf("%d\n", total);

    return 0;
}
