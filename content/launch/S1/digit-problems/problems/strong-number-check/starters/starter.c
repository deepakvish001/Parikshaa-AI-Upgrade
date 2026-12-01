#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number to check is already read */

    /* yahan likho: work on a copy of n; for each digit d (with % 10 and / 10) make d! with a small loop (remember 0! = 1) and add it to a total; print YES if the total equals n, else NO */

    return 0;
}
