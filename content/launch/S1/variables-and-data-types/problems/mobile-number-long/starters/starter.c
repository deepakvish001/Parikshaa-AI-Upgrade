#include <stdio.h>

int main(void) {
    long long m;
    char name[32];
    if (scanf("%lld %31s", &m, name) != 2) return 0;   // the number and the name are already read

    /* yahan likho: print Call <name> at <m> (use %lld for m) */

    return 0;
}
