#include <math.h>
#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int a = 1; a <= n; a++) {
        for (int b = a + 1; b <= n; b++) {
            int s = a * a + b * b;
            if (s > n * n) {
                break;
            }
            int c = (int) sqrt((double) s);
            while (c * c > s) {
                c--;
            }
            while ((c + 1) * (c + 1) <= s) {
                c++;
            }
            if (c * c == s) {
                count++;
            }
        }
    }
    printf("%d\n", count);
    return 0;
}
