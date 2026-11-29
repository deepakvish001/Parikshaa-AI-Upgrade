#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int total = 0;
    int t = n;                          /* work on a copy: n is needed at the end */
    while (t > 0) {
        int d = t % 10;
        int fact = 1;                   /* 0! = 1: the loop below does not run */
        for (int i = 1; i <= d; i++) {
            fact = fact * i;
        }
        total = total + fact;
        t = t / 10;
    }
    printf("%s\n", total == n ? "YES" : "NO");
    return 0;
}
