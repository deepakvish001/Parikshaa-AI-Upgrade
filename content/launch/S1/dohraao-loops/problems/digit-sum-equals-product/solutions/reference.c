#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int x = 1; x <= n; x++) {
        int m = x;
        int s = 0;
        int p = 1;
        while (m > 0) {
            int d = m % 10;
            s += d;
            p *= d;
            m /= 10;
        }
        if (s == p) count++;
    }
    printf("%d\n", count);
    return 0;
}
