#include <stdio.h>

int main(void) {
    int x, lo, hi;
    if (scanf("%d %d %d", &x, &lo, &hi) != 3) return 0;
    if (!(lo <= x && x <= hi)) {   /* NOT inside the stretch */
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
