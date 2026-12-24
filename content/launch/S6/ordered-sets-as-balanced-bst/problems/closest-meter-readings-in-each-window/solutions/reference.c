#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A treap: an ordered map from a key to one integer (a count, or any value). */
typedef struct Node { long long key; int val; unsigned pri; struct Node *l, *r; } Node;
static unsigned seed = 2463534242u;
static Node* find_node(Node* t, long long key) {
    while (t && t->key != key) t = key < t->key ? t->l : t->r;
    return t;
}
static void split(Node* t, long long key, Node** a, Node** b) {
    if (!t) { *a = *b = NULL; return; }
    if (t->key < key) { *a = t; split(t->r, key, &t->r, b); }
    else { *b = t; split(t->l, key, a, &t->l); }
}
static Node* merge_nodes(Node* a, Node* b) {
    if (!a) return b;
    if (!b) return a;
    if (a->pri > b->pri) { a->r = merge_nodes(a->r, b); return a; }
    b->l = merge_nodes(a, b->l);
    return b;
}
static void put_key(Node** root, long long key, int val) {
    Node* n = find_node(*root, key);
    if (n) { n->val = val; return; }
    n = (Node*)calloc(1, sizeof(Node));
    seed ^= seed << 13; seed ^= seed >> 17; seed ^= seed << 5;
    n->key = key; n->val = val; n->pri = seed;
    Node *a, *b;
    split(*root, key, &a, &b);
    *root = merge_nodes(merge_nodes(a, n), b);
}
static void drop_key(Node** root, long long key) {
    while (*root && (*root)->key != key) root = key < (*root)->key ? &(*root)->l : &(*root)->r;
    if (*root) { Node* old = *root; *root = merge_nodes(old->l, old->r); free(old); }
}
static Node* ceil_node(Node* t, long long key) {
    Node* best = NULL;
    while (t) { if (t->key >= key) { best = t; t = t->l; } else t = t->r; }
    return best;
}
static Node* floor_node(Node* t, long long key) {
    Node* best = NULL;
    while (t) { if (t->key <= key) { best = t; t = t->r; } else t = t->l; }
    return best;
}

static void change(Node** map, long long key, int step) {
    Node* at = find_node(*map, key);
    int now = (at ? at->val : 0) + step;
    if (now) put_key(map, key, now);
    else drop_key(map, key);
}

/* Writes the smallest difference and its count for every group of k readings. */
void closest_readings(int n, int k, const int* a, int* smallest, int* how_many) {
    Node *vals = NULL, *gaps = NULL;
    for (int right = 0; right < n; right++) {
        long long x = a[right];
        Node *p = floor_node(vals, x), *s = ceil_node(vals, x + 1);
        if (p && s) change(&gaps, s->key - p->key, -1);
        if (p) change(&gaps, x - p->key, 1);
        if (s) change(&gaps, s->key - x, 1);
        change(&vals, x, 1);
        if (right >= k) {
            long long old = a[right - k];
            change(&vals, old, -1);
            Node *l = floor_node(vals, old), *r = ceil_node(vals, old + 1);
            if (l) change(&gaps, old - l->key, -1);
            if (r) change(&gaps, r->key - old, -1);
            if (l && r) change(&gaps, r->key - l->key, 1);
        }
        if (right >= k - 1) {
            Node* low = ceil_node(gaps, 0);
            smallest[right - k + 1] = (int)low->key;
            how_many[right - k + 1] = low->val;
        }
    }
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* smallest = (int*)malloc(n * sizeof(int));
    int* how_many = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    closest_readings(n, k, a, smallest, how_many);
    for (int i = 0; i + k <= n; i++) printf("%d %d\n", smallest[i], how_many[i]);
    return 0;
}
