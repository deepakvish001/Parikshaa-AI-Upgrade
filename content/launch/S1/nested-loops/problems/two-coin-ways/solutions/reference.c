#include <stdio.h>

int main(void) {
    int a, x, y;
    if (scanf("%d %d %d", &a, &x, &y) != 3) return 0;
    int count = 0;
    for (int p = 0; p * x <= a; p++) {
        int rest = a - p * x;
        if (rest % y == 0) {
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}
