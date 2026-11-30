#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    if (t < 18) {
        printf("COLD\n");
    } else if (t <= 26) {           /* here t >= 18 is already known */
        printf("PLEASANT\n");
    } else {
        printf("HOT\n");
    }
    return 0;
}
