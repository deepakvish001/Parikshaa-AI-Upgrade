#include <stdio.h>
#include <stdlib.h>

/* beads is a stack in an array: the string, first bead at the bottom, the newest bead on top.
   knots is a second stack: each save point is the length of the string when it was tied.
   cnt[c] is how many beads of colour c are on the string; distinct counts the colours with cnt > 0. */
#define MAXC 100000
static int *beads;
static int len = 0;
static int *knots;
static int knot_top = 0;
static int cnt[MAXC + 1];
static int distinct = 0;

void add_bead(int c) {
    beads[len++] = c;
    cnt[c]++;
    if (cnt[c] == 1) distinct++; /* a colour that was not on the string before */
}

void save_point(void) {
    knots[knot_top++] = len;
}

void go_back(void) {
    if (knot_top == 0) return; /* no save point: nothing happens */
    int mark = knots[--knot_top]; /* the newest knot is used up */
    /* Each bead is taken off at most once in the whole run, so all go_back calls together are O(q). */
    while (len > mark) {
        int c = beads[--len];
        cnt[c]--;
        if (cnt[c] == 0) distinct--; /* the last bead of this colour is gone */
    }
}

int colour_count(void) {
    return distinct;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    beads = malloc(sizeof(int) * (q + 1));
    knots = malloc(sizeof(int) * (q + 1));
    for (int i = 0; i < q; i++) {
        char cmd[4];
        scanf("%3s", cmd);
        if (cmd[0] == '+') {
            int c;
            scanf("%d", &c);
            add_bead(c);
        } else if (cmd[0] == 'S') {
            save_point();
        } else if (cmd[0] == 'B') {
            go_back();
        } else {
            printf("%d\n", colour_count());
        }
    }
    return 0;
}
