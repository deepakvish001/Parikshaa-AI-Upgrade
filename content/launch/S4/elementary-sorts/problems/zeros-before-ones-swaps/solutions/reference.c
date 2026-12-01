#include <stdio.h>

static char s[200005];

int main(void) {
    int n;
    if (scanf("%d %200004s", &n, s) != 2) return 0;
    long long ones = 0, swaps = 0; /* swaps reach 10^10: 64-bit */
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') ones++;
        else swaps += ones; /* this 0 must pass every 1 to its left */
    }
    printf("%lld\n", swaps);
    return 0;
}
