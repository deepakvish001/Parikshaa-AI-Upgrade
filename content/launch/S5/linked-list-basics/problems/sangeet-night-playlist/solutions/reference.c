#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The playlist lives in an array pool: node k has the song val[k] and the link nxt[k] (-1 = none).
   Node 0 is a dummy in front of the first song. cur is the current song's node (-1 when the
   playlist is empty) and prev is the node just before it, so nxt[prev] == cur whenever cur != -1. */
static int *val, *nxt;
static int used = 1, prev = 0, cur = -1;

static int new_node(int x) {
    val[used] = x;
    nxt[used] = -1;
    return used++;
}

void add_after(int x) {
    int k = new_node(x);
    if (cur == -1) {
        nxt[0] = k;
        prev = 0;
        cur = k;
        return;
    }
    nxt[k] = nxt[cur];
    nxt[cur] = k;
}

void delete_current(void) {
    if (cur == -1) return;
    nxt[prev] = nxt[cur];
    if (nxt[prev] == -1) prev = 0; /* cur was the last song: start again from the first one */
    cur = nxt[prev];
}

void move_next(void) {
    if (cur == -1) return;
    if (nxt[cur] == -1) prev = 0; /* from the last song, go back to the first one */
    else prev = cur;
    cur = nxt[prev];
}

void go_first(void) {
    if (cur == -1) return;
    prev = 0;
    cur = nxt[0];
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    val = malloc(sizeof(int) * (n + q + 1));
    nxt = malloc(sizeof(int) * (n + q + 1));
    val[0] = 0;
    nxt[0] = -1;
    int last = 0;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        int k = new_node(x);
        nxt[last] = k;
        last = k;
    }
    prev = 0;
    cur = nxt[0];
    char c[8];
    while (q--) {
        scanf("%7s", c);
        if (strcmp(c, "add") == 0) {
            int x;
            scanf("%d", &x);
            add_after(x);
        } else if (strcmp(c, "del") == 0) {
            delete_current();
        } else if (strcmp(c, "next") == 0) {
            move_next();
        } else {
            go_first();
        }
        printf("%d\n", cur != -1 ? val[cur] : 0);
    }
    if (nxt[0] == -1) {
        printf("EMPTY\n");
    } else {
        for (int k = nxt[0]; k != -1; k = nxt[k]) printf(nxt[k] != -1 ? "%d " : "%d\n", val[k]);
    }
    free(val);
    free(nxt);
    return 0;
}
