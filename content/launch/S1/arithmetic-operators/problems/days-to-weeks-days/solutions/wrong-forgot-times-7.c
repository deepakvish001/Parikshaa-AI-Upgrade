#include <stdio.h>

int main(void) {
    int d;
    if (scanf("%d", &d) != 1) return 0;
    int w = d / 7;
    int left = d - w;      /* should take away w * 7 days, not w days */
    printf("%d %d\n", w, left);
    return 0;
}
