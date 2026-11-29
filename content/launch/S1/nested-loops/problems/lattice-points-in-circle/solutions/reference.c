#include <stdio.h>

int main(void) {
    int r;
    if (scanf("%d", &r) != 1) return 0;
    int count = 0;
    for (int x = -r; x <= r; x++) {
        for (int y = -r; y <= r; y++) {
            if (x * x + y * y <= r * r) {
                count++;
            }
        }
    }
    printf("%d\n", count);
    return 0;
}
