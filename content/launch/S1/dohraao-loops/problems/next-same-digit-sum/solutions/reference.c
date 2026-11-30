#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int target = 0;
    int x = n;
    while (x > 0) {
        target += x % 10;
        x /= 10;
    }
    int m = n + 1;
    while (1) {
        int s = 0;
        x = m;
        while (x > 0) {
            s += x % 10;
            x /= 10;
        }
        if (s == target) break;
        m++;
    }
    printf("%d\n", m);
    return 0;
}
