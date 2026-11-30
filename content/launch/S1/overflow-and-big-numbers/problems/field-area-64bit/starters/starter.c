#include <stdio.h>

int main(void) {
    long long length, width;
    if (scanf("%lld %lld", &length, &width) != 2) return 0;   /* the field's sides are already read (long long: the area can pass 2^31 - 1) */

    /* yahan likho: multiply length and width, then print the area (use %lld) */

    return 0;
}
