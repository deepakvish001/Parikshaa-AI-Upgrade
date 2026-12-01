#include <stdio.h>
#include <string.h>

static char a[200000][11];   /* the names of the sorted book, at most 10 letters each */

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", a[i]);
    char x[11], y[11];
    while (q--) {
        scanf("%10s %10s", x, y);
        int ans = 0;   /* TODO: the number of lines from the first x to the last y, or 0 */
        printf("%d\n", ans);
    }
    return 0;
}
