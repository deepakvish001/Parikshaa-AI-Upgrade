#include <stdio.h>

int main(void) {
    int a, p;
    if (scanf("%d %d", &a, &p) != 2) return 0;
    if (a == 1 && p == 1) {      /* both papers are shown */
        printf("ALLOWED\n");
    } else {                     /* at least one paper is missing */
        printf("NOT ALLOWED\n");
    }
    return 0;
}
