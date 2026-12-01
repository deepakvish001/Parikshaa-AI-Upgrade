#include <stdio.h>

static int first_order[16]; /* fill it with the first good list in dictionary order */

/* Return the number of different lists of amounts that never make the box short. */
long long count_orders(const int *a, int len, int c) {
    /* TODO: your code here */
    return 0;
}

int main(void) {
    /* read the input, solve, print */
    int len, c;
    if (scanf("%d %d", &len, &c) != 2) return 0;
    int a[16];
    for (int i = 0; i < len; i++) scanf("%d", &a[i]);
    long long count = count_orders(a, len, c);
    printf("%lld\n", count);
    if (count > 0) {
        for (int i = 0; i < len; i++) printf("%d%c", first_order[i], i + 1 < len ? ' ' : '\n');
    }
    return 0;
}
