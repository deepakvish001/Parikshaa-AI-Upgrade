#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int best = 0;
    for (int i = 0; i < n; i++) {
        long long x, y;   /* stall i */
        scanf("%lld %lld", &x, &y);
        /* TODO: find the ray of this stall and count it */
    }
    printf("%d\n", best);
    return 0;
}
