#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, k;
        scanf("%d %d", &n, &k);
        /* TODO: build an order of the tiles 1..n whose hops take exactly k different values
           and print it on one line */
    }
    return 0;
}
