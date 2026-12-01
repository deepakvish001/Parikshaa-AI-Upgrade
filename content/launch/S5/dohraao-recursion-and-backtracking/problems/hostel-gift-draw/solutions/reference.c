#include <stdio.h>
#include <stdlib.h>

int n;
int room[9], p[9], used[9];
int count = 0;
char* out;    /* the ways, one per line */
size_t len = 0;

void give_from(int i) {
    /* Friends 1..i-1 already have a receiver. Choose one for friend i. */
    if (i > n) {
        /* Base case: record this way. */
        for (int k = 1; k <= n; k++) {
            if (k > 1) out[len++] = ' ';
            out[len++] = (char)('0' + p[k]);
        }
        out[len++] = '\n';
        count++;
        return;
    }
    /* Increasing order of receivers gives dictionary order. */
    for (int v = 1; v <= n; v++) {
        if (used[v] || v == i || v == room[i]) continue;
        p[i] = v;
        used[v] = 1;
        give_from(i + 1);
        used[v] = 0; /* undo */
    }
}

int main(void) {
    if (scanf("%d", &n) != 1) return 0;
    for (int k = 1; k <= n; k++) scanf("%d", &room[k]);
    out = malloc(40320 * 17 + 16); /* at most 8! ways of at most 16 characters */
    give_from(1);
    printf("%d\n", count);
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
