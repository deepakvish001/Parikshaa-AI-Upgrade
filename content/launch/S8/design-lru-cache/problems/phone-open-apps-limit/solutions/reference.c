#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
/* A circle through node 0: nxt[0] is the newest app, prv[0] the oldest. */
typedef struct {
    int limit, used;
    int prv[IDS], nxt[IDS];
    char open[IDS];
} Apps;

Apps* apps_new(int limit) {
    Apps* a = (Apps*)calloc(1, sizeof(Apps));
    a->limit = limit;
    return a;
}

static void take_out(Apps* a, int x) {
    a->nxt[a->prv[x]] = a->nxt[x];
    a->prv[a->nxt[x]] = a->prv[x];
}

static void put_first(Apps* a, int x) {
    a->prv[x] = 0;
    a->nxt[x] = a->nxt[0];
    a->prv[a->nxt[0]] = x;
    a->nxt[0] = x;
}

int close_app(Apps* a, int app) {
    if (!a->open[app]) return 0;
    take_out(a, app);
    a->open[app] = 0;
    a->used--;
    return 1;
}

int open_app(Apps* a, int app) {
    int closed = -1;
    if (a->open[app]) {
        take_out(a, app);
        put_first(a, app);
    } else {
        a->open[app] = 1;
        put_first(a, app);
        a->used++;
        if (a->used > a->limit) {
            closed = a->prv[0];
            close_app(a, closed);
        }
    }
    return closed;
}

int previous_app(Apps* a) {
    return a->used < 2 ? -1 : a->nxt[a->nxt[0]];
}

int main(void) {
    int limit, q;
    if (scanf("%d %d", &limit, &q) != 2) return 0;
    Apps* phone = apps_new(limit);
    while (q--) {
        char op;
        int app;
        if (scanf(" %c", &op) != 1) break;
        if (op == 'P') printf("%d\n", previous_app(phone));
        else if (scanf("%d", &app) == 1) printf("%d\n", op == 'O' ? open_app(phone, app) : close_app(phone, app));
    }
    free(phone);
    return 0;
}
