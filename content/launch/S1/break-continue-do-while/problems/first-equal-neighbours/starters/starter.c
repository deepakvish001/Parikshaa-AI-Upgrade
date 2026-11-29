#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;   /* the number of days is already read; the n step counts come next */

    /* yahan likho: read the step counts one by one, keeping the day before in prev; break at the first day i (from 2) whose value equals prev; print that day i, or NONE */

    return 0;
}
