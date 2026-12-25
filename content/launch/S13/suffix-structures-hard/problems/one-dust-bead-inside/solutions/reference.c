#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
   in one common order; place[i] is the place of the prefix that ends at bead i. */
typedef struct {
    int states;
    int (*nxt)[26];
    int *len, *link, *weight, *start, *place;
} Sam;

static Sam build_sam(const char* s, int n) {
    Sam a;
    int last = 0;
    a.states = 1;
    a.nxt = calloc(2 * n + 2, sizeof(*a.nxt));
    a.len = calloc(2 * n + 2, sizeof(int));
    a.link = calloc(2 * n + 2, sizeof(int));
    a.weight = calloc(2 * n + 2, sizeof(int));
    a.start = calloc(2 * n + 2, sizeof(int));
    a.place = calloc(n + 1, sizeof(int));
    a.link[0] = -1;
    int *ends = calloc(n + 1, sizeof(int)), *from = calloc(n + 2, sizeof(int));
    int *order = calloc(2 * n + 2, sizeof(int)), *unused = calloc(2 * n + 2, sizeof(int));
    for (int i = 0; i < n; i++) {
        int c = s[i] - 'a', cur = a.states++, p = last;
        a.len[cur] = i + 1;
        while (p >= 0 && !a.nxt[p][c]) {
            a.nxt[p][c] = cur;
            p = a.link[p];
        }
        if (p >= 0) {
            int q = a.nxt[p][c];
            if (a.len[q] == a.len[p] + 1) {
                a.link[cur] = q;
            } else {
                int clone = a.states++;
                a.len[clone] = a.len[p] + 1;
                a.link[clone] = a.link[q];
                memcpy(a.nxt[clone], a.nxt[q], sizeof(a.nxt[q]));
                while (p >= 0 && a.nxt[p][c] == q) {
                    a.nxt[p][c] = clone;
                    p = a.link[p];
                }
                a.link[q] = a.link[cur] = clone;
            }
        }
        ends[i] = cur;
        last = cur;
    }
    for (int v = 0; v < a.states; v++) from[a.len[v] + 1]++;
    for (int i = 1; i <= n + 1; i++) from[i] += from[i - 1];
    for (int v = 0; v < a.states; v++) order[from[a.len[v]]++] = v;
    for (int i = 0; i < n; i++) a.weight[ends[i]] = unused[ends[i]] = 1;
    for (int i = a.states - 1; i > 0; i--) a.weight[a.link[order[i]]] += a.weight[order[i]];
    for (int i = 1; i < a.states; i++) {
        int v = order[i], up = a.link[v];
        a.start[v] = unused[up];
        unused[up] += a.weight[v];
        unused[v] += a.start[v];
    }
    for (int i = 0; i < n; i++) a.place[i] = a.start[ends[i]];
    free(ends), free(from), free(order), free(unused);
    return a;
}

static void free_sam(Sam* a) {
    free(a->nxt), free(a->len), free(a->link), free(a->weight), free(a->start), free(a->place);
}

/* Events sit in linked lists, one list for each position of the first order. */
typedef struct {
    int next, lo, hi, design, sign;
} Event;

typedef struct {
    int used, *head;
    Event* list;
} Events;

static Events make_events(int n, int most) {
    Events e = {0, malloc((n + 1) * sizeof(int)), malloc((most + 1) * sizeof(Event))};
    memset(e.head, -1, (n + 1) * sizeof(int));
    return e;
}

static void add_event(Events* e, int x, int lo, int hi, int design, int sign) {
    Event fresh = {e->head[x], lo, hi, design, sign};
    e->list[e->used] = fresh;
    e->head[x] = e->used++;
}

/* Move over the first order and count the points of the second order in lo .. hi - 1 for every event. */
static void sweep(const Events* all, int n, const int* points, int* answer) {
    int* tree = calloc(n + 1, sizeof(int));
    for (int x = 0; x <= n; x++) {
        for (int k = all->head[x]; k >= 0; k = all->list[k].next) {
            Event e = all->list[k];
            int inside = 0;
            for (int i = e.hi; i; i &= i - 1) inside += tree[i];
            for (int i = e.lo; i; i &= i - 1) inside -= tree[i];
            answer[e.design] += e.sign * inside;
        }
        if (x < n && points[x] >= 0)
            for (int i = points[x] + 1; i <= n; i += i & -i) tree[i]++;
    }
    free(tree);
}

/* Write the number of places with a dusty copy for each of the q designs into answer (all 0 at the start). */
void dust_places(const char* s, int q, char* const* designs, int* answer) {
    int n = strlen(s), total = 0;
    char* turned = malloc(n + 1);
    for (int i = 0; i < n; i++) turned[i] = s[n - 1 - i];
    Sam a = build_sam(s, n), b = build_sam(turned, n);
    /* Point e: a prefix ends before bead e, and a suffix starts at bead e (touch) or at bead e + 1 (gap). */
    int *touch = malloc(n * sizeof(int)), *gap = malloc(n * sizeof(int));
    memset(touch, -1, n * sizeof(int));
    memset(gap, -1, n * sizeof(int));
    for (int e = 1; e < n; e++) {
        touch[a.place[e - 1]] = b.place[n - 1 - e];
        if (e + 1 < n) gap[a.place[e - 1]] = b.place[n - 2 - e];
    }
    for (int k = 0; k < q; k++) total += strlen(designs[k]);
    Events one = make_events(n, 2 * total), two = make_events(n, 2 * total);
    int *front = malloc((total + 1) * sizeof(int)), *back = malloc((total + 1) * sizeof(int));
    for (int k = 0; k < q; k++) {
        const char* p = designs[k];
        int many = strlen(p);
        memset(front, 0, (many + 1) * sizeof(int));
        memset(back, 0, (many + 1) * sizeof(int));
        for (int j = 1; j <= many; j++)
            if (!(front[j] = a.nxt[front[j - 1]][p[j - 1] - 'a'])) break;
        for (int j = 1; j <= many; j++)
            if (!(back[j] = b.nxt[back[j - 1]][p[many - j] - 'a'])) break;
        for (int j = 1; j < many; j++) {
            int u = front[j], w = back[many - j];
            if (!u || !w) continue;
            int lo = b.start[w], hi = lo + b.weight[w];
            add_event(&one, a.start[u], lo, hi, k, -1);
            add_event(&one, a.start[u] + a.weight[u], lo, hi, k, 1);
            u = front[j + 1];
            if (j + 1 < many && u) {
                add_event(&two, a.start[u], lo, hi, k, 1);
                add_event(&two, a.start[u] + a.weight[u], lo, hi, k, -1);
            }
        }
    }
    sweep(&one, n, gap, answer);
    sweep(&two, n, touch, answer);
    free(turned), free(touch), free(gap), free(front), free(back);
    free(one.head), free(one.list), free(two.head), free(two.list);
    free_sam(&a);
    free_sam(&b);
}

int main(void) {
    static char s[100005], text[200005];
    int q, used = 0;
    if (scanf("%100004s %d", s, &q) != 2) return 0;
    char** designs = malloc(q * sizeof(char*));
    int* answer = calloc(q, sizeof(int));
    for (int k = 0; k < q; k++) {
        designs[k] = text + used;
        if (scanf("%100004s", designs[k]) != 1) return 0;
        used += strlen(designs[k]) + 1;
    }
    dust_places(s, q, designs, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    free(designs);
    free(answer);
    return 0;
}
