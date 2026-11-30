#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int steps = 0;
    while (n != 1 && n != 4) {
        int s = 0;
        int m = n;
        while (m > 0) {
            int d = m % 10;
            s += d * d;
            m /= 10;
        }
        n = s;
        steps++;
    }
    if (n == 1) printf("HAPPY %d\n", steps);
    else printf("SAD %d\n", steps);
    return 0;
}
