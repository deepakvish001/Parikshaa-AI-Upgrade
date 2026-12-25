#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    int m, p, e, ways = 0;
    if (scanf("%d %d %d", &m, &p, &e) != 3) return 0;
    for (int pens = 0; pens <= m / p; pens++) {
        if ((m - pens * p) % e == 0) ways++;
    }
    printf("%d\n", ways);
    return 0;
}
