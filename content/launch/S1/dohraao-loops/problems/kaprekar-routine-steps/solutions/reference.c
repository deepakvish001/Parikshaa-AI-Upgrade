#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int steps = 0;
    while (n != 6174) {
        int big = 0;
        for (int d = 9; d >= 0; d--) {
            int c = 0;
            int m = n;
            for (int i = 0; i < 4; i++) {
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) big = big * 10 + d;
        }
        int small = 0;
        for (int d = 0; d <= 9; d++) {
            int c = 0;
            int m = n;
            for (int i = 0; i < 4; i++) {
                if (m % 10 == d) c++;
                m /= 10;
            }
            for (int j = 0; j < c; j++) small = small * 10 + d;
        }
        n = big - small;
        steps++;
    }
    printf("%d\n", steps);
    return 0;
}
