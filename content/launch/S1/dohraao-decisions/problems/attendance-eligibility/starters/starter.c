#include <stdio.h>

int main(void) {
    long long a, t;
    int f;
    if (scanf("%lld %lld %d", &a, &t, &f) != 3) return 0;   /* classes attended, total classes and the medical flag are already read */

    /* yahan likho: check at least 75%, or at least 60% with f = 1, using whole numbers only; print ALLOWED or DETAINED */

    return 0;
}
