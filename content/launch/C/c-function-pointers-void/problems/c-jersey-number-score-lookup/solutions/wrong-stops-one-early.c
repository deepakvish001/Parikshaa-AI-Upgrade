#include <stdio.h>
#include <stdlib.h>

struct Player {
    int id;
    int runs;
};

static int keyAgainstPlayer(const void *key, const void *elem) {
    int k = *(const int *)key;
    const struct Player *p = elem;
    return (k > p->id) - (k < p->id);
}

const struct Player *findPlayer(const struct Player *team, int n, int id) {
    int lo = 0, hi = n - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        int c = keyAgainstPlayer(&id, &team[mid]);
        if (c == 0) return &team[mid];
        if (c < 0) hi = mid - 1;
        else lo = mid + 1;
    }
    return NULL;
}

static int byId(const void *a, const void *b) {
    int x = ((const struct Player *)a)->id;
    int y = ((const struct Player *)b)->id;
    return (x > y) - (x < y);
}

int main(void) {
    static struct Player team[10005];
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d", &team[i].id, &team[i].runs);
    qsort(team, (size_t)n, sizeof team[0], byId);
    while (q--) {
        int id;
        scanf("%d", &id);
        const struct Player *p = findPlayer(team, n, id);
        if (p == NULL) printf("none\n");
        else printf("%d %d\n", p->runs, (int)(p - team) + 1);
    }
    return 0;
}
