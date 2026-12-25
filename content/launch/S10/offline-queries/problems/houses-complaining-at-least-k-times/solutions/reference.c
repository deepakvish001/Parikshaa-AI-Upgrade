#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int house, pos; } Entry;

static int byHouse(const void* a, const void* b) {
    const Entry* x = (const Entry*)a;
    const Entry* y = (const Entry*)b;
    if (x->house != y->house) return x->house < y->house ? -1 : 1;
    return x->pos - y->pos;
}

static void add(int* t, int n, int i, int v) {
    for (; i <= n; i += i & -i) t[i] += v;
}

static int total(const int* t, int i) {
    int s = 0;
    for (; i > 0; i -= i & -i) s += t[i];
    return s;
}

/* log[i] is the house of entry i + 1. ls[j], rs[j] are 1-based. Write the counts in answer. */
void repeat_houses(int n, const int* log, int k, int q, const int* ls, const int* rs, int* answer) {
    Entry* e = malloc(n * sizeof(Entry));
    int* slot = malloc((n + 1) * sizeof(int));
    int* tree = calloc(n + 1, sizeof(int));
    int* head = malloc((n + 1) * sizeof(int));
    int* link = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) e[i] = (Entry){log[i], i + 1};
    qsort(e, n, sizeof(Entry), byHouse);
    for (int i = 0; i < n; i++) slot[e[i].pos] = i;
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < q; j++) {
        link[j] = head[rs[j]];
        head[rs[j]] = j;
    }
    for (int r = 1; r <= n; r++) {
        int at = slot[r] - (k - 1);
        if (at >= 0 && e[at].house == log[r - 1]) {
            add(tree, n, e[at].pos, 1);
            if (at > 0 && e[at - 1].house == log[r - 1]) add(tree, n, e[at - 1].pos, -1);
        }
        for (int j = head[r]; j >= 0; j = link[j]) answer[j] = total(tree, r) - total(tree, ls[j] - 1);
    }
    free(e); free(slot); free(tree); free(head); free(link);
}

int main(void) {
    int n, q, k;
    if (scanf("%d %d %d", &n, &q, &k) != 3) return 0;
    int* log = malloc(n * sizeof(int));
    int* ls = malloc(q * sizeof(int));
    int* rs = malloc(q * sizeof(int));
    int* answer = malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &log[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &ls[i], &rs[i]);
    repeat_houses(n, log, k, q, ls, rs, answer);
    for (int i = 0; i < q; i++) printf("%d\n", answer[i]);
    return 0;
}
