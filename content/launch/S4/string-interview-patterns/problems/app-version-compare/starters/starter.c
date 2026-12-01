#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char a[800005], b[800005];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        scanf("%800004s %800004s", a, b);
        char verdict = '=';
        /* TODO: compare a and b part by part and set verdict to '<', '=' or '>' */
        printf("%c\n", verdict);
    }
    return 0;
}
