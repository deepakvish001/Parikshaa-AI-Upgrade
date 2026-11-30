#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* 1 struct per team; qsort with a compare function that checks the 3 keys in order. */
typedef struct {
    int solved, penalty;
    char name[9];
} Team;

static int cmp_team(const void *pa, const void *pb) {
    const Team *a = pa, *b = pb;
    if (a->solved != b->solved) return a->solved > b->solved ? -1 : 1; /* more solved first */
    if (a->penalty != b->penalty) return a->penalty < b->penalty ? -1 : 1;
    return strcmp(a->name, b->name);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Team *t = malloc(sizeof(Team) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%d %d %8s", &t[i].solved, &t[i].penalty, t[i].name) != 3) return 0;
    qsort(t, (size_t)n, sizeof(Team), cmp_team);
    char *out = malloc((size_t)n * 10 + 1);
    size_t len = 0;
    for (int i = 0; i < n; i++) {
        size_t k = strlen(t[i].name);
        memcpy(out + len, t[i].name, k);
        len += k;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    free(out);
    free(t);
    return 0;
}
