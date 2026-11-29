#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int best;
    if (scanf("%d", &best) != 1) return 0;
    int where = 1;
    int i = 2;
    while (i < n) {                      /* < instead of <=: the last value is never read */
        int x;
        if (scanf("%d", &x) != 1) return 0;
        if (x > best) {
            best = x;
            where = i;
        }
        i++;
    }
    printf("%d %d\n", best, where);
    return 0;
}
