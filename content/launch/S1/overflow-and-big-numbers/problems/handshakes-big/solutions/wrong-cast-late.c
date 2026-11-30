#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long shakes = n * (n - 1) / 2;   /* worked out in int first, then copied into the big box */
    printf("%lld\n", shakes);
    return 0;
}
