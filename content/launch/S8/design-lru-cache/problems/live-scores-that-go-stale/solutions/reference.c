#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define IDS 100001
/* Two circles through node 0. In each, nxt[0] is the oldest. ends 0 means not stored. */
typedef struct {
    int prv[IDS], nxt[IDS];
} Chain;

typedef struct {
    int capacity, life, stored;
    int score[IDS], ends[IDS];
    Chain used, saved;
} Scores;

static void take_out(Chain* c, int x) {
    c->nxt[c->prv[x]] = c->nxt[x];
    c->prv[c->nxt[x]] = c->prv[x];
}

static void put_last(Chain* c, int x) {
    c->nxt[x] = 0;
    c->prv[x] = c->prv[0];
    c->nxt[c->prv[0]] = x;
    c->prv[0] = x;
}

Scores* scores_new(int capacity, int life) {
    Scores* s = (Scores*)calloc(1, sizeof(Scores));
    s->capacity = capacity;
    s->life = life;
    return s;
}

static void drop(Scores* s, int match) {
    take_out(&s->used, match);
    take_out(&s->saved, match);
    s->ends[match] = 0;
    s->stored--;
}

static void drop_stale(Scores* s, int t) {
    while (s->saved.nxt[0] && s->ends[s->saved.nxt[0]] <= t) drop(s, s->saved.nxt[0]);
}

void scores_save(Scores* s, int t, int match, int score) {
    drop_stale(s, t);
    if (s->ends[match]) drop(s, match);
    else if (s->stored == s->capacity) drop(s, s->used.nxt[0]);
    s->score[match] = score;
    s->ends[match] = t + s->life;
    put_last(&s->used, match);
    put_last(&s->saved, match);
    s->stored++;
}

int scores_read(Scores* s, int t, int match) {
    drop_stale(s, t);
    if (!s->ends[match]) return -1;
    take_out(&s->used, match);
    put_last(&s->used, match);
    return s->score[match];
}

int scores_alive(Scores* s, int t) {
    drop_stale(s, t);
    return s->stored;
}

int main(void) {
    int capacity, life, q;
    if (scanf("%d %d %d", &capacity, &life, &q) != 3) return 0;
    Scores* app = scores_new(capacity, life);
    while (q--) {
        char op;
        int t, match, score;
        if (scanf(" %c %d", &op, &t) != 2) break;
        if (op == 'C') printf("%d\n", scores_alive(app, t));
        else if (op == 'R') {
            if (scanf("%d", &match) == 1) printf("%d\n", scores_read(app, t, match));
        } else if (scanf("%d %d", &match, &score) == 2) {
            scores_save(app, t, match, score);
        }
    }
    free(app);
    return 0;
}
