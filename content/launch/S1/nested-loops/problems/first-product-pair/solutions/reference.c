#include <stdio.h>

int main(void) {
    int n, t;
    if (scanf("%d %d", &n, &t) != 2) return 0;
    int found = 0;
    int ra = 0, rb = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a; b <= n; b++) {
            if (a * b == t) {
                found = 1;
                ra = a;
                rb = b;
                break;
            }
        }
        if (found) {
            break;
        }
    }
    if (found) {
        printf("%d %d\n", ra, rb);
    } else {
        printf("NONE\n");
    }
    return 0;
}
