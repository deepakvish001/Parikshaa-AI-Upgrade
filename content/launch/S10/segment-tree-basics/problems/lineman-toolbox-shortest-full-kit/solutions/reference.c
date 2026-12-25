#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000
static int FULL;

typedef struct {
    int len, best, np, ns;
    int pm[21], pl[21], sm[21], sl[21];
} Node;

static void leaf(Node* t, int x) {
    t->len = 1;
    t->best = x == FULL ? 1 : NONE;
    t->np = t->ns = x ? 1 : 0;
    t->pm[0] = t->sm[0] = x;
    t->pl[0] = t->sl[0] = 1;
}

static int chain(int* mask, int* len, int k, const int* far_mask, const int* far_len, int far_k, int shift) {
    int have = k ? mask[k - 1] : 0;
    for (int i = 0; i < far_k; i++)
        if ((have | far_mask[i]) != have) {
            have |= far_mask[i];
            mask[k] = have;
            len[k++] = shift + far_len[i];
        }
    return k;
}

/* res must be a different node from a and b */
static void join(const Node* a, const Node* b, Node* res) {
    res->len = a->len + b->len;
    res->best = a->best < b->best ? a->best : b->best;
    if (a->ns && b->np) {
        int j = b->np - 1, most = b->pm[j];
        for (int i = 0; i < a->ns; i++) {
            if ((a->sm[i] | most) != FULL) continue;
            while (j && (a->sm[i] | b->pm[j - 1]) == FULL) j--;
            if (a->sl[i] + b->pl[j] < res->best) res->best = a->sl[i] + b->pl[j];
        }
    }
    memcpy(res->pm, a->pm, a->np * sizeof(int));
    memcpy(res->pl, a->pl, a->np * sizeof(int));
    res->np = chain(res->pm, res->pl, a->np, b->pm, b->pl, b->np, a->len);
    memcpy(res->sm, b->sm, b->ns * sizeof(int));
    memcpy(res->sl, b->sl, b->ns * sizeof(int));
    res->ns = chain(res->sm, res->sl, b->ns, a->sm, a->sl, a->ns, b->len);
}

/* events[j] = {1, i, x} box of pole i becomes x, {2, l, r} question. Returns the number of answers. */
int shortest_kits(int n, int b, const int* kit, int q, int (*events)[3], int* answers) {
    FULL = (1 << b) - 1;
    int size = 1, count = 0;
    while (size < n) size *= 2;
    Node* tree = (Node*)calloc(2 * size, sizeof(Node));
    for (int i = 0; i < size; i++) leaf(&tree[size + i], i < n ? kit[i] : 0);
    for (int node = size - 1; node > 0; node--) join(&tree[2 * node], &tree[2 * node + 1], &tree[node]);
    for (int j = 0; j < q; j++) {
        const int* e = events[j];
        if (e[0] == 1) {
            int node = size + e[1] - 1;
            leaf(&tree[node], e[2]);
            for (node /= 2; node > 0; node /= 2) join(&tree[2 * node], &tree[2 * node + 1], &tree[node]);
            continue;
        }
        int first[64], last[64], f = 0, g = 0;
        for (int lo = e[1] - 1 + size, hi = e[2] + size; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first[f++] = lo++;
            if (hi & 1) last[g++] = --hi;
        }
        while (g > 0) first[f++] = last[--g];
        Node buffer[2];
        buffer[0].len = buffer[0].np = buffer[0].ns = 0;
        buffer[0].best = NONE;
        int at = 0;
        for (int i = 0; i < f; i++) {
            join(&buffer[at], &tree[first[i]], &buffer[1 - at]);
            at = 1 - at;
        }
        answers[count++] = buffer[at].best < NONE ? buffer[at].best : -1;
    }
    free(tree);
    return count;
}

int main(void) {
    int n, q, b;
    if (scanf("%d %d %d", &n, &q, &b) != 3) return 0;
    int* kit = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &kit[i]);
    int (*events)[3] = malloc(q * sizeof *events);
    for (int j = 0; j < q; j++) scanf("%d %d %d", &events[j][0], &events[j][1], &events[j][2]);
    int* answers = (int*)malloc(q * sizeof(int));
    int count = shortest_kits(n, b, kit, q, events, answers);
    for (int i = 0; i < count; i++) printf("%d\n", answers[i]);
    free(kit);
    free(events);
    free(answers);
    return 0;
}
