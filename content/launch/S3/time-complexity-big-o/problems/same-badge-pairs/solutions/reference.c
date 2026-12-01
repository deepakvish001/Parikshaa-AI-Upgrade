#include <stdio.h>

/* f[v] = how many visitors wear badge v. 10^6 + 1 ints are about 4 MB, so the array is static.
   One badge can repeat 2 * 10^5 times, so f * (f - 1) and the answer need 64 bits. */
#define MAXB 1000000
static int f[MAXB + 1];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int top = 0;
    for (int i = 0; i < n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        f[x]++;
        if (x > top) top = x;
    }
    long long pairs = 0;
    for (int v = 1; v <= top; v++) {
        if (f[v] >= 2) pairs += (long long) f[v] * (f[v] - 1) / 2;
    }
    printf("%lld\n", pairs);
    return 0;
}
