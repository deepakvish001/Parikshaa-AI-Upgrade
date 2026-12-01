#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char tok[400005];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char kind[16];
    while (q--) {
        scanf("%15s", kind);
        if (strcmp(kind, "ENCODE") == 0) {
            int k;
            scanf("%d", &k);
            for (int t = 0; t < k; t++) {
                scanf("%400004s", tok);
                /* TODO: print the piece <length>#<word> of this word */
            }
            /* TODO: end the packed line */
        } else {
            scanf("%400004s", tok);
            /* TODO: unpack tok and print "<count> <word> <word> ..." */
        }
    }
    return 0;
}
