#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int ones = 0;                       /* at most 20 x 10^6, far below 2^31 - 1 */
    for (int i = 1; i <= n; i++) {
        int t = i;                      /* a copy: the loop below destroys it */
        while (t > 0) {
            ones = ones + t % 2;        /* the last binary digit: 0 or 1 */
            t = t / 2;                  /* drop that binary digit */
        }
    }
    printf("%d\n", ones);
    return 0;
}
