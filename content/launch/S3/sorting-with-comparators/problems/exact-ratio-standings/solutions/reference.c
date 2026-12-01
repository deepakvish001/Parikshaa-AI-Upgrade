#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Higher w / g first (cross-multiplied in 64 bits), then more games, then the name. */
typedef struct {
    char name[9];
    long long w, g;
} Team;

static int cmp_team(const void *pa, const void *pb) {
    const Team *a = pa, *b = pb;
    long long l = a->w * b->g, r = b->w * a->g;
    if (l != r) return l > r ? -1 : 1;
    if (a->g != b->g) return a->g > b->g ? -1 : 1;
    return strcmp(a->name, b->name);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    Team *t = malloc(sizeof(Team) * (size_t)n);
    for (int i = 0; i < n; i++)
        if (scanf("%8s %lld %lld", t[i].name, &t[i].w, &t[i].g) != 3) return 0;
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
