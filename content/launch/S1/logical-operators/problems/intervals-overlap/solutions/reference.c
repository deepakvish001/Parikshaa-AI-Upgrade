#include <stdio.h>

int main(void) {
    int a, b, c, d;
    if (scanf("%d %d %d %d", &a, &b, &c, &d) != 4) return 0;
    /* A starts no later than B ends, and B starts no later than A ends */
    if (a <= d && c <= b) {
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
