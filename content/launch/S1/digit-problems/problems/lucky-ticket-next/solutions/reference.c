#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int m = n;                          /* n itself counts: the first lucky ticket at or after n */
    int found = 0;
    while (!found) {
        int left = m / 1000;            /* the first 3 digits of the 6-digit ticket */
        int right = m % 1000;           /* the last 3 digits */
        int sl = 0, sr = 0, t;
        t = left;
        while (t > 0) {
            sl = sl + t % 10;
            t = t / 10;
        }
        t = right;
        while (t > 0) {
            sr = sr + t % 10;
            t = t / 10;
        }
        if (sl == sr) {
            found = 1;
        } else {
            m = m + 1;
        }
    }
    printf("%06d\n", m);                /* width 6, filled with zeros on the left */
    return 0;
}
