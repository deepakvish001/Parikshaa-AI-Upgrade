#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
#define ALL (IDS + 50005)
/* Nodes below IDS are videos; node IDS + c is the head of the circle of videos with c uses. */
typedef struct {
    int slots, used, fewest;
    int prv[ALL], nxt[ALL];
    int uses[IDS], minute[IDS];
} Shelf;

Shelf* shelf_new(int slots) {
    Shelf* s = (Shelf*)calloc(1, sizeof(Shelf));
    s->slots = slots;
    for (int i = IDS; i < ALL; i++) s->prv[i] = s->nxt[i] = i;
    return s;
}

static void take_out(Shelf* s, int x) {
    s->nxt[s->prv[x]] = s->nxt[x];
    s->prv[s->nxt[x]] = s->prv[x];
}

static void put_last(Shelf* s, int head, int x) {
    s->prv[x] = s->prv[head];
    s->nxt[x] = head;
    s->nxt[s->prv[head]] = x;
    s->prv[head] = x;
}

static void bump(Shelf* s, int v) {
    int c = s->uses[v];
    take_out(s, v);
    if (s->nxt[IDS + c] == IDS + c && s->fewest == c) s->fewest = c + 1;
    s->uses[v] = c + 1;
    put_last(s, IDS + c + 1, v);
}

int download(Shelf* s, int v, int minute) {
    int removed = -1;
    if (s->uses[v]) {
        bump(s, v);
    } else {
        if (s->used == s->slots) {
            removed = s->nxt[IDS + s->fewest];
            take_out(s, removed);
            s->uses[removed] = 0;
            s->used--;
        }
        s->uses[v] = 1;
        s->used++;
        put_last(s, IDS + 1, v);
        s->fewest = 1;
    }
    s->minute[v] = minute;
    return removed;
}

int resume(Shelf* s, int v) {
    if (!s->uses[v]) return -1;
    bump(s, v);
    return s->minute[v];
}

int main(void) {
    int slots, q;
    if (scanf("%d %d", &slots, &q) != 2) return 0;
    Shelf* shelf = shelf_new(slots);
    while (q--) {
        char op;
        int video, minute;
        if (scanf(" %c %d", &op, &video) != 2) break;
        if (op == 'R') printf("%d\n", resume(shelf, video));
        else if (scanf("%d", &minute) == 1) printf("%d\n", download(shelf, video, minute));
    }
    return 0;
}
