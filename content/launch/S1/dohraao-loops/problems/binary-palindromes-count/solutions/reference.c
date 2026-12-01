#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int count = 0;
    for (int x = 1; x <= n; x++) {
        int m = x;
        int rev = 0;
        while (m > 0) {
            rev = rev * 2 + m % 2;
            m /= 2;
        }
        if (rev == x) count++;
    }
    printf("%d\n", count);
    return 0;
}
