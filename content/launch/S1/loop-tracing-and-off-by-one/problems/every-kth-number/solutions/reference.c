#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int first = 1;
    for (int m = k; m <= n; m += k) {        /* k, 2k, 3k, ... while m <= n */
        if (!first) printf(" ");
        printf("%d", m);
        first = 0;
    }
    printf("\n");
    return 0;
}
