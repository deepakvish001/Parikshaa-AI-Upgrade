#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of entries is already read; scanf("%lld", &x) reads the next entry */
    long long total = 0;                  /* the sum of the entries that are not negative */
    int count = 0;                        /* how many entries are not negative */

    /* yahan likho: read the n entries one by one; skip a negative entry with continue; add every other entry to total and count it; print total and count */

    return 0;
}
