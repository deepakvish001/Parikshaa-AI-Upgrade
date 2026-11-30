#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* C has no deque. The line never holds more than n + q parcels and grows by at most q at each
   end, so an array of n + 2q + 2 slots with the parcels starting in the middle is enough:
   a[head..tail-1] is the line. flip == 0: a[head] is the front; flip == 1: a[tail-1] is. */
int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    size_t cap = (size_t)n + 2 * (size_t)q + 2;
    int *a = malloc(sizeof(int) * cap);
    size_t head = (size_t)q + 1, tail = head;
    for (int i = 0; i < n; i++)
        if (scanf("%d", &a[tail++]) != 1) return 0;
    char *out = malloc(((size_t)n + 2 * (size_t)q) * 12 + 16);
    size_t len = 0;
    int flip = 0;
    char cmd[16];
    for (int i = 0; i < q; i++) {
        if (scanf("%15s", cmd) != 1) return 0;
        int is_in = strcmp(cmd, "in") == 0;
        if (is_in || strcmp(cmd, "urgent") == 0) {
            int x;
            if (scanf("%d", &x) != 1) return 0;
            if (is_in == (flip == 0)) a[tail++] = x;
            else a[--head] = x;
        } else if (strcmp(cmd, "turn") == 0) {
            flip = 1 - flip;
        } else if (head == tail) {
            len += sprintf(out + len, "EMPTY\n");
        } else if ((strcmp(cmd, "ship") == 0) == (flip == 0)) {
            len += sprintf(out + len, "%d\n", a[head++]);
        } else {
            len += sprintf(out + len, "%d\n", a[--tail]);
        }
    }
    if (head == tail) {
        len += sprintf(out + len, "EMPTY\n");
    } else {
        size_t m = tail - head;
        for (size_t k = 0; k < m; k++) {
            int v = flip == 0 ? a[head + k] : a[tail - 1 - k];
            len += sprintf(out + len, k == 0 ? "%d" : " %d", v);
        }
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(a);
    return 0;
}
