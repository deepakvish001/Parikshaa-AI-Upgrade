#include <stdio.h>

/* Every triple a <= b <= c <= n; with c the longest side, a*a + b*b >= c*c is the rule. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long count = 0;
    for (int c = 1; c <= n; c++)
        for (int b = 1; b <= c; b++)
            for (int a = 1; a <= b; a++)
                if (a * a + b * b >= c * c) count++;
    printf("%lld\n", count);
    return 0;
}
