#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest moves so that a OR b becomes c. */
int min_flips(int a, int b, int c) {
    int flips = 0;
    while (a || b || c) {
        int x = a & 1, y = b & 1, z = c & 1;
        flips += z ? 1 - (x | y) : x + y;
        a >>= 1;
        b >>= 1;
        c >>= 1;
    }
    return flips;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int a, b, c;
        if (scanf("%d %d %d", &a, &b, &c) != 3) return 0;
        printf("%d\n", min_flips(a, b, c));
    }
    return 0;
}
