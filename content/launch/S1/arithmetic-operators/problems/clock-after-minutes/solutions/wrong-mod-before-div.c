#include <stdio.h>

int main(void) {
    int h, m, k;
    if (scanf("%d %d %d", &h, &m, &k) != 3) return 0;
    int total = h * 60 + m + k;
    printf("%d %d\n", total % 24 / 60, total % 60);   /* % runs first, then / 60: almost always 0 */
    return 0;
}
