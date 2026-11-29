#include <stdio.h>

int main(void) {
    int age, f;
    if (scanf("%d %d", &age, &f) != 2) return 0;   /* the age and the full fare are already read */

    /* yahan likho: start with the full fare; if age is below 12, change it to half the fare rounded up, (f + 1) / 2; then print it */

    return 0;
}
