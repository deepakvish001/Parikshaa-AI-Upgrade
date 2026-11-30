#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d%d\n", n % 10, n / 10);   /* digits side by side: 40 shows 04 */
    return 0;
}
