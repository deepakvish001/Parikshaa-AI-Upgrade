#include <stdio.h>

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;   /* the number of teams and the team that pulls out are already read */

    /* yahan likho: loop i from 1 to n and j from i + 1 to n, print each match as i vs j and count it, then print the count; then loop over the pairs again, skip (continue) every match where i == k or j == k, print the others, count them in a fresh counter, and print that count */

    return 0;
}
