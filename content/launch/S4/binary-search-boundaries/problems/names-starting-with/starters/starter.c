#include <stdio.h>
#include <string.h>

static char a[100000][11];   /* the diary names in dictionary order, at most 10 letters each */

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", a[i]);
    char p[11];
    while (q--) {
        scanf("%10s", p);
        int cnt = 0;   /* TODO: how many names start with p */
        printf("%d\n", cnt);
    }
    return 0;
}
