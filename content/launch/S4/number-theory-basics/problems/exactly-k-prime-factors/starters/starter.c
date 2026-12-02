#include <stdio.h>

int main(void) {
    /* TODO: anything you want to prepare once, before the questions */
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int n, k;
        scanf("%d %d", &n, &k);
        int ans = 0;   /* TODO: how many x from 1 to n have exactly k distinct prime factors */
        printf("%d\n", ans);
    }
    return 0;
}
