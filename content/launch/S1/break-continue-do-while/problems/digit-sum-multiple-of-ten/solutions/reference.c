#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n;
    while (1) {
        int t = m;
        int s = 0;
        while (t > 0) {
            s += t % 10;
            t /= 10;
        }
        if (s % 10 == 0) {
            break;
        }
        m++;
    }
    printf("%d\n", m);
    return 0;
}
