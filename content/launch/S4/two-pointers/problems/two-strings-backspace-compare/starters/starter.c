#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char a[450005], b[450005];   /* Ravi's keys, Meena's keys */

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%450004s", a);
        scanf("%450004s", b);
        int equal = 0;
        /* TODO: decide whether a and b leave the same final text */
        puts(equal ? "YES" : "NO");
    }
    return 0;
}
