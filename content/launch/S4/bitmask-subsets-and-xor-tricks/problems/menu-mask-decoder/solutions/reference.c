#include <stdio.h>
#include <string.h>

static char name[20][16];
static int price[20];

int main(void) {
    int n, q;
    if (scanf("%d", &n) != 1) return 0;
    /* Dish i (i = 0 .. n - 1) is bit i of an order code. */
    for (int i = 0; i < n; i++) scanf("%15s %d", name[i], &price[i]);
    scanf("%d", &q);
    for (int j = 0; j < q; j++) {
        int m;
        scanf("%d", &m);
        int total = 0, any = 0;
        for (int i = 0; i < n; i++) {
            if ((m >> i) & 1) { /* bit i is 1: dish i is in the order */
                fputs(name[i], stdout);
                putchar(' ');
                total += price[i];
                any = 1;
            }
        }
        if (!any) fputs("none ", stdout); /* the code 0 has no dish */
        printf("%d\n", total); /* at most 2 * 10^6: an int is enough */
    }
    return 0;
}
