#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int first = 1;
    /* starts at 0 because "loops start at 0": prints a sapling 0 that does not exist */
    for (int m = 0; m <= n; m += k) {
        if (!first) printf(" ");
        printf("%d", m);
        first = 0;
    }
    printf("\n");
    return 0;
}
