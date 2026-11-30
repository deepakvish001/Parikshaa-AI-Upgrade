#include <stdio.h>

int main(void) {
    int a, b;
    if (scanf("%d %d", &a, &b) != 2) return 0;
    int count = 0;
    for (int i = a; i <= b; i++) {      /* b is included */
        int t = i;                      /* work on a copy: the digit loop destroys t */
        int rev = 0;
        while (t > 0) {
            rev = rev * 10 + t % 10;
            t = t / 10;
        }
        if (rev == i) {
            count++;
        }
    }
    printf("%d\n", count);
    return 0;
}
