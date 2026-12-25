#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* bulbs is a string of '0' and '1'. Return the fewest presses, or -1. */
long long min_presses(int n, const char* bulbs) {
    int odd = 0;
    long long presses = 0;
    for (int i = 0; i < n; i++) {
        if (bulbs[i] == '1') odd ^= 1;
        presses += odd;
    }
    return odd ? -1 : presses;
}

int main(void) {
    static char bulbs[100005];
    int n;
    if (scanf("%d %100000s", &n, bulbs) != 2) return 0;
    printf("%lld\n", min_presses(n, bulbs));
    return 0;
}
