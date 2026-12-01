#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int i = 1;
    while (i <= 10) {           /* exactly 10 rounds: i = 1, 2, ..., 10 */
        printf("%d x %d = %d\n", n, i, n * i);
        i++;
    }
    return 0;
}
