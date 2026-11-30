#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int found = 0;
    for (int a = 2; a <= n; a++) {
        int sa = 1;
        for (int d = 2; d * d <= a; d++) {
            if (a % d == 0) {
                sa += d;
                if (d != a / d) sa += a / d;
            }
        }
        int b = sa;
        if (a < b && b <= n) {
            int sb = 1;
            for (int d = 2; d * d <= b; d++) {
                if (b % d == 0) {
                    sb += d;
                    if (d != b / d) sb += b / d;
                }
            }
            if (sb == a) {
                printf("%d %d\n", a, b);
                found++;
            }
        }
    }
    if (found == 0) printf("NONE\n");
    return 0;
}
