#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n;
    while (1) {
        int s = 0;
        while (m > 0) {          /* takes the digits out of m itself, so m becomes 0 */
            s += m % 10;
            m /= 10;
        }
        if (s % 10 == 0) {
            break;
        }
        m++;
    }
    printf("%d\n", m);
    return 0;
}
