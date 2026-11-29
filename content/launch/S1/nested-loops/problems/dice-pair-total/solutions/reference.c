#include <stdio.h>

int main(void) {
    int a, b, s;
    if (scanf("%d %d %d", &a, &b, &s) != 3) return 0;
    int count = 0;
    for (int x = 1; x <= a; x++) {
        for (int y = 1; y <= b; y++) {
            if (x + y == s) {
                count++;
            }
        }
    }
    printf("%d\n", count);
    return 0;
}
