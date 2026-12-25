#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int len, p0, p1, s0, s1, best;
} Node;

static int larger(int a, int b) { return a > b ? a : b; }

static Node join(Node a, Node b) {
    Node c;
    c.len = a.len + b.len;
    c.p0 = a.p0 == a.len ? a.len + b.p0 : a.p0;
    c.s0 = b.s0 == b.len ? b.len + a.s0 : b.s0;
    c.p1 = a.p0 == a.len ? a.len + b.p1 : (a.p1 == a.len ? a.len + b.p0 : a.p1);
    c.s1 = b.s0 == b.len ? b.len + a.s1 : (b.s1 == b.len ? b.len + a.s0 : b.s1);
    c.best = larger(larger(a.best, b.best), larger(a.s1 + b.p0, a.s0 + b.p1));
    return c;
}

static Node leaf(int rise, int P) {
    int is_free = rise <= 0;
    int pass = rise <= 0 || rise <= P;
    Node c = {1, is_free, pass, is_free, pass, pass};
    return c;
}

/* changes holds q triples l, r, x; the answer after change k goes to answer[k]. */
void longest_rolls(int n, const int* h, int P, int q, const int* changes, int* answer) {
    int size = 1;
    while (size < n) size *= 2;
    int* d = (int*)calloc(n, sizeof(int));
    Node* tree = (Node*)calloc(2 * size, sizeof(Node));
    for (int i = 0; i < 2 * size; i++) tree[i].len = 1;
    for (int i = 0; i + 1 < n; i++) {
        d[i] = h[i + 1] - h[i];
        tree[size + i] = leaf(d[i], P);
    }
    for (int i = size - 1; i > 0; i--) tree[i] = join(tree[2 * i], tree[2 * i + 1]);
    for (int k = 0; k < q; k++) {
        int l = changes[3 * k], r = changes[3 * k + 1], x = changes[3 * k + 2];
        int ends[2] = {l - 2, r - 1}, delta[2] = {x, -x};
        for (int j = 0; j < 2; j++) {
            int at = ends[j];
            if (at < 0 || at >= n - 1) continue;
            d[at] += delta[j];
            int node = size + at;
            tree[node] = leaf(d[at], P);
            for (node >>= 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
        }
        answer[k] = tree[1].best + 1;
    }
    free(d);
    free(tree);
}

int main(void) {
    int n, q, P;
    if (scanf("%d %d %d", &n, &q, &P) != 3) return 0;
    int* h = (int*)malloc(n * sizeof(int));
    int* changes = (int*)malloc(3 * q * sizeof(int));
    int* answer = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    for (int k = 0; k < 3 * q; k++) scanf("%d", &changes[k]);
    longest_rolls(n, h, P, q, changes, answer);
    for (int k = 0; k < q; k++) printf("%d\n", answer[k]);
    return 0;
}
