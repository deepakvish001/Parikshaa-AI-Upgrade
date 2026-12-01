#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the size of the sand timer is already read */

    /* yahan likho: top half, i from 1 to n: i - 1 spaces and 2(n - i) + 1 stars; bottom half, i from 2 to n: n - i spaces and 2i - 1 stars */

    return 0;
}
