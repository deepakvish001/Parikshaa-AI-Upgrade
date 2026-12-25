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

/* For every clamp writes p and the number sealed; returns the number of clamps. */
int fix_leaks(int q, char (*kind)[8], const int* x, const int* w, int* point, int* sealed) {
    Node* leaks = NULL;
    int clamps = 0;
    for (int i = 0; i < q; i++) {
        if (kind[i][0] == 'l') {
            put_key(&leaks, x[i], 1);
            continue;
        }
        Node* at = ceil_node(leaks, x[i]);
        int p = at ? (int)at->key : -1, count = 0;
        long long end = (long long)p + w[i];
        while (at && at->key <= end) {
            long long key = at->key;
            drop_key(&leaks, key);
            count++;
            at = ceil_node(leaks, key);
        }
        point[clamps] = p;
        sealed[clamps++] = count;
    }
    return clamps;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char (*kind)[8] = malloc(q * sizeof(*kind));
    int* x = (int*)malloc(q * sizeof(int));
    int* w = (int*)calloc(q, sizeof(int));
    int* point = (int*)malloc(q * sizeof(int));
    int* sealed = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%7s %d", kind[i], &x[i]);
        if (kind[i][0] == 'c') scanf("%d", &w[i]);
    }
    int clamps = fix_leaks(q, kind, x, w, point, sealed);
    for (int i = 0; i < clamps; i++) printf("%d %d\n", point[i], sealed[i]);
    return 0;
}
