#include <stdio.h>
#include <stdlib.h>

static char s[200005];   /* s[0..n-1]: the winner of each event */

int main(void) {
    int n;
    if (scanf("%d %200000s", &n, s) != 2) return 0;
    long long ans = 0;   /* TODO: count the stretches where a, b and c appear equally often */
    printf("%lld\n", ans);
    return 0;
}
