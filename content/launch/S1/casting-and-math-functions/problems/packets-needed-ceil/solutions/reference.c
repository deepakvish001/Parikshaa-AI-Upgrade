#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int boxes = (n + k - 1) / k;     /* n + k - 1 is at most 1000999999, so it fits in int */
    printf("%d\n", boxes);
    return 0;
}
