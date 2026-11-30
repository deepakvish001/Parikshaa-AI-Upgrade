#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int low = 1000000;                   /* "big enough" start, but values go up to 10^9 */
    for (int i = 1; i <= n; i++) {
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (x < low) {
            low = x;
        }
        printf("%d\n", low);
    }
    return 0;
}
