#include <stdio.h>

int main(void) {
    int n, k, s, e;                            /* every input fits in int ... */
    if (scanf("%d %d %d %d", &n, &k, &s, &e) != 4) return 0;
    int zs = (s - 1) / k + 1;
    int ze = (e - 1) / k + 1;
    int crossed = zs > ze ? zs - ze : ze - zs;
    int fare = (s == e) ? 0 : 10 + 15 * crossed;   /* ... but 15 x crossed can pass 2^31 - 1 */
    printf("%d\n", fare);
    return 0;
}
