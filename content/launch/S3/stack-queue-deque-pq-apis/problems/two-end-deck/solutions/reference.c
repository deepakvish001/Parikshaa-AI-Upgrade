#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no deque type. The deck never holds more than n + q cards, and it can grow by at most
   q at each end, so an array of n + 2q + 2 slots with the cards starting in the middle is
   enough: deck[head..tail-1] is the deck, top first. Both ends are O(1). */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    size_t cap = (size_t)n + 2 * (size_t)q + 2;
    int *deck = malloc(sizeof(int) * cap);
    size_t head = (size_t)q + 1, tail = head;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &deck[tail++]) != 1) return 0;
    char *out = malloc(((size_t)n + 2 * (size_t)q) * 12 + 16);
    size_t len = 0;
    char cmd[16];
    for (int i = 0; i < q; i++) {
        if (scanf("%15s", cmd) != 1) return 0;
        int x;
        if (strcmp(cmd, "top") == 0) {
            if (scanf("%d", &x) != 1) return 0;
            deck[--head] = x;
        } else if (strcmp(cmd, "bottom") == 0) {
            if (scanf("%d", &x) != 1) return 0;
            deck[tail++] = x;
        } else if (head == tail) {
            len += sprintf(out + len, "NONE\n");
        } else if (strcmp(cmd, "draw-top") == 0) {
            len += sprintf(out + len, "%d\n", deck[head++]);
        } else {
            len += sprintf(out + len, "%d\n", deck[--tail]);
        }
    }
    if (head == tail) {
        len += sprintf(out + len, "EMPTY\n");
    } else {
        for (size_t k = head; k < tail; k++) len += sprintf(out + len, k == head ? "%d" : " %d", deck[k]);
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(deck);
    return 0;
}
