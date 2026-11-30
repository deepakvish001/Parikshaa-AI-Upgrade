#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int ways = 0;
    for (int a = 0; a * a <= n; a++) {
        for (int b = a; a * a + b * b <= n; b++) {
            int rest = n - a * a - b * b;
            int c = (int) sqrt((double) rest);
            while (c * c > rest) c--;
            while ((c + 1) * (c + 1) <= rest) c++;
            if (c * c == rest && c >= b) {
                ways++;
            }
        }
    }
    printf("%d\n", ways);
    return 0;
}
