#include <stdio.h>
#include <stdlib.h>

/* C has no sorted set. Seats are only taken, never freed, so jump[x] == x while seat x is
   free, and a taken seat points further right. Following the jumps from s (with path
   compression) reaches the smallest free seat >= s; seat n + 1 means none. */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int *jump = malloc(sizeof(int) * (n + 2));
    for (int x = 0; x <= n + 1; x++) jump[x] = x;
    char *out = malloc((size_t)q * 8 + 1);
    size_t len = 0;
    for (int j = 0; j < q; j++) {
        int s;
        if (scanf("%d", &s) != 1) return 0;
        int seat = s;
        while (jump[seat] != seat) seat = jump[seat];
        while (jump[s] != seat) {
            int next = jump[s];
            jump[s] = seat;
            s = next;
        }
        if (seat > n) {
            len += sprintf(out + len, "NONE\n");
        } else {
            jump[seat] = seat + 1;
            len += sprintf(out + len, "%d\n", seat);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(jump);
    return 0;
}
