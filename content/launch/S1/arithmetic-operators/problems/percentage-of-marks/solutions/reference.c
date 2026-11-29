#include <stdio.h>

int main(void) {
    int o, t;
    if (scanf("%d %d", &o, &t) != 2) return 0;
    int p = o * 100 / t;     /* multiply first, then divide: the cut happens only once, at the end */
    printf("%d\n", p);
    return 0;
}
