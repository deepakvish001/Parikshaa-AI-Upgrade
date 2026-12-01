#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* Marks are 0..100, so 101 boxes: cnt[v] = how many students got mark v. */
    static int cnt[101];
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        cnt[x]++;
    }
    /* Walk the boxes from 0 up and write each mark as many times as it was counted. */
    int printed = 0;
    for (int v = 0; v <= 100; v++) {
        for (int t = 0; t < cnt[v]; t++) {
            if (printed > 0) putchar(' ');
            printf("%d", v);
            printed++;
        }
    }
    putchar('\n');
    return 0;
}
