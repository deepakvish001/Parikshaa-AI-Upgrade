#include <stdio.h>

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        if (n == 1) {
            /* 1 entry that is not 0 can never add up to 0. */
            puts("-1");
            continue;
        }
        int printed = 0, k = 1;
        if (n % 2 == 1) {
            /* Odd n: 3 entries that cancel, then +k, -k pairs above 3. */
            printf("1 2 -3");
            printed = 3;
            k = 4;
        }
        while (printed < n) {
            printf(printed ? " %d %d" : "%d %d", k, -k);
            printed += 2;
            k++;
        }
        putchar('\n');
    }
    return 0;
}
