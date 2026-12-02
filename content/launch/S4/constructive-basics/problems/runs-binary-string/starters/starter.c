#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int c = 0; c < t; c++) {
        int a, b, x;
        scanf("%d %d %d", &a, &b, &x);
        /* TODO: build a string of a zeros and b ones with exactly x changes, or -1 */
        printf("\n");
    }
    return 0;
}
