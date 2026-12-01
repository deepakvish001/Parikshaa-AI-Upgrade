#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n + 1;                      /* strictly greater: start after n */
    int found = 0;
    while (!found) {
        int t = m;
        int rev = 0;
        while (t > 0) {
            rev = rev * 10 + t % 10;
            t = t / 10;
        }
        if (rev == m) {
            found = 1;
        } else {
            m = m + 1;
        }
    }
    printf("%d\n", m);
    return 0;
}
