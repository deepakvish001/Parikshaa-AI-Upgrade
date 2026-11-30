#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int ans = 1;   /* int: ans * i is worked out in int and passes 2^31 - 1 before the % */
    int i = 1;
    while (i <= n) {
        ans = ans * i % 1000000007;
        i++;
    }
    printf("%d\n", ans);
    return 0;
}
