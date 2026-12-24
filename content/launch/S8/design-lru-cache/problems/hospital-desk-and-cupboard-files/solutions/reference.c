#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100003
/* Two circles: the desk goes through node HEAD1, the cupboard through HEAD2. After a head comes its newest file. */
#define HEAD1 100001
#define HEAD2 100002
typedef struct {
    int room[3], used[3];
    int prv[IDS], nxt[IDS], place[IDS];
} Desk;

Desk* desk_new(int d, int c) {
    Desk* k = (Desk*)calloc(1, sizeof(Desk));
    k->room[1] = d;
    k->room[2] = c;
    k->prv[HEAD1] = k->nxt[HEAD1] = HEAD1;
    k->prv[HEAD2] = k->nxt[HEAD2] = HEAD2;
    return k;
}

static void take_out(Desk* k, int x) {
    k->nxt[k->prv[x]] = k->nxt[x];
    k->prv[k->nxt[x]] = k->prv[x];
    k->used[k->place[x]]--;
    k->place[x] = 0;
}

static void put_first(Desk* k, int place, int x) {
    int head = place == 1 ? HEAD1 : HEAD2;
    k->prv[x] = head;
    k->nxt[x] = k->nxt[head];
    k->prv[k->nxt[head]] = x;
    k->nxt[head] = x;
    k->place[x] = place;
    k->used[place]++;
}

int desk_open_file(Desk* k, int patient) {
    int where = k->place[patient];
    if (where) take_out(k, patient);
    put_first(k, 1, patient);
    if (k->used[1] > k->room[1]) {
        int old = k->prv[HEAD1];
        take_out(k, old);
        put_first(k, 2, old);
        if (k->used[2] > k->room[2]) take_out(k, k->prv[HEAD2]);
    }
    return where;
}

int main(void) {
    int d, c, q;
    if (scanf("%d %d %d", &d, &c, &q) != 3) return 0;
    Desk* files = desk_new(d, c);
    for (int i = 0; i < q; i++) {
        int patient;
        if (scanf("%d", &patient) != 1) break;
        printf("%d%c", desk_open_file(files, patient), i + 1 < q ? ' ' : '\n');
    }
    free(files);
    return 0;
}
