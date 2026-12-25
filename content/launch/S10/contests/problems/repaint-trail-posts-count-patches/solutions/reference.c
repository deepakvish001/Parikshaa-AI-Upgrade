#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int first, last, to[3], pairs[9];
} Node;
static Node tree_[1 << 18];

static int code(char c) { return c == 'R' ? 0 : c == 'G' ? 1 : 2; }

static void paint(int v, const int* f) {
    Node* a = &tree_[v];
    int moved[9] = {0};
    for (int x = 0; x < 3; x++)
        for (int y = 0; y < 3; y++) moved[f[x] * 3 + f[y]] += a->pairs[x * 3 + y];
    memcpy(a->pairs, moved, sizeof moved);
    a->first = f[a->first];
    a->last = f[a->last];
    for (int c = 0; c < 3; c++) a->to[c] = f[a->to[c]];
}

static void pull(int v) {
    Node *a = &tree_[v], *l = &tree_[2 * v], *r = &tree_[2 * v + 1];
    for (int k = 0; k < 9; k++) a->pairs[k] = l->pairs[k] + r->pairs[k];
    a->pairs[l->last * 3 + r->first]++;
    a->first = l->first;
    a->last = r->last;
}

static void push(int v) {
    Node* a = &tree_[v];
    if (a->to[0] == 0 && a->to[1] == 1 && a->to[2] == 2) return;
    paint(2 * v, a->to);
    paint(2 * v + 1, a->to);
    for (int c = 0; c < 3; c++) a->to[c] = c;
}

static void build(int v, int lo, int hi, const char* s) {
    for (int c = 0; c < 3; c++) tree_[v].to[c] = c;
    if (lo == hi) {
        tree_[v].first = tree_[v].last = code(s[lo - 1]);
        return;
    }
    int mid = (lo + hi) / 2;
    build(2 * v, lo, mid, s);
    build(2 * v + 1, mid + 1, hi, s);
    pull(v);
}

static void update(int v, int lo, int hi, int l, int r, const int* f) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        paint(v, f);
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    update(2 * v, lo, mid, l, r, f);
    update(2 * v + 1, mid + 1, hi, l, r, f);
    pull(v);
}

static void query(int v, int lo, int hi, int l, int r, int* before, int* changes) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) {
        const Node* a = &tree_[v];
        for (int k = 0; k < 9; k++)
            if (k % 4 != 0) *changes += a->pairs[k];
        if (*before >= 0 && *before != a->first) (*changes)++;
        *before = a->last;
        return;
    }
    push(v);
    int mid = (lo + hi) / 2;
    query(2 * v, lo, mid, l, r, before, changes);
    query(2 * v + 1, mid + 1, hi, l, r, before, changes);
}
/* Writes the answers of the orders of kind 2 and returns how many there are. */
int paint_patches(int n, const char* posts, int q, const int* kind, const int* l, const int* r, char (*table)[4], int* answers) {
    build(1, 1, n, posts);
    int count_ = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i] == 1) {
            int f[3] = {code(table[i][0]), code(table[i][1]), code(table[i][2])};
            update(1, 1, n, l[i], r[i], f);
        } else {
            int before = -1, changes = 0;
            query(1, 1, n, l[i], r[i], &before, &changes);
            answers[count_++] = changes + 1;
        }
    }
    return count_;
}

int main(void) {
    int n, q;
    static char posts[100005];
    if (scanf("%d %d %s", &n, &q, posts) != 3) return 0;
    int* kind = (int*)malloc(q * sizeof(int));
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    char(*table)[4] = calloc(q, 4);
    for (int i = 0; i < q; i++) {
        scanf("%d %d %d", &kind[i], &l[i], &r[i]);
        if (kind[i] == 1) scanf("%3s", table[i]);
    }
    int m = paint_patches(n, posts, q, kind, l, r, table, answers);
    for (int i = 0; i < m; i++) printf("%d\n", answers[i]);
    return 0;
}
