#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* qsort is not stable, so the input position is part of every key. */
typedef struct {
    char name[9], team[9];
    int rating, idx, first;
} Player;

static int cmp_team(const void *pa, const void *pb) {
    const Player *a = *(Player *const *)pa, *b = *(Player *const *)pb;
    int c = strcmp(a->team, b->team);
    if (c != 0) return c;
    return (a->idx > b->idx) - (a->idx < b->idx);
}

static int cmp_final(const void *pa, const void *pb) {
    const Player *a = *(Player *const *)pa, *b = *(Player *const *)pb;
    if (a->first != b->first) return a->first < b->first ? -1 : 1;
    if (a->rating != b->rating) return a->rating > b->rating ? -1 : 1;
    return (a->idx > b->idx) - (a->idx < b->idx);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Player *p = malloc(sizeof(Player) * (size_t)n);
    Player **v = malloc(sizeof(Player *) * (size_t)n);
    for (int i = 0; i < n; i++) {
        if (scanf("%8s %8s %d", p[i].name, p[i].team, &p[i].rating) != 3) return 0;
        p[i].idx = i;
        v[i] = &p[i];
    }
    qsort(v, (size_t)n, sizeof(Player *), cmp_team);
    int start = 0;
    for (int k = 0; k < n; k++) {
        if (k == 0 || strcmp(v[k]->team, v[k - 1]->team) != 0) start = v[k]->idx;
        v[k]->first = start;
    }
    qsort(v, (size_t)n, sizeof(Player *), cmp_final);
    char *out = malloc((size_t)n * 10 + 1);
    size_t len = 0;
    for (int k = 0; k < n; k++) {
        size_t m = strlen(v[k]->name);
        memcpy(out + len, v[k]->name, m);
        len += m;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(v);
    free(p);
    return 0;
}
