#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a / b cut toward zero, with no * / or % . */
int full_shares(int a, int b) {
    long long left = a, part = b;
    if (left < 0) left = -left;
    if (part < 0) part = -part;
    long long q = 0;
    for (int s = 31; s >= 0; s--) {
        if ((left >> s) >= part) {
            left -= part << s;
            q |= 1LL << s;
        }
    }
    if ((a < 0) != (b < 0)) q = -q;
    if (q > 2147483647LL) q = 2147483647LL;
    return (int)q;
}

int main(void) {
    int t, a, b;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        if (scanf("%d %d", &a, &b) != 2) break;
        printf("%d\n", full_shares(a, b));
    }
    return 0;
}
