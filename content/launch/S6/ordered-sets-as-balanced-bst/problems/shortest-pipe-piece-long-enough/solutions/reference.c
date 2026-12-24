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

/* Writes into answers[i] the piece picked for needs[i], or -1. */
void give_pieces(int n, const int* pieces, int q, const int* needs, int* answers) {
    Node* store = NULL;
    for (int i = 0; i < n; i++) {
        Node* at = find_node(store, pieces[i]);
        put_key(&store, pieces[i], at ? at->val + 1 : 1);
    }
    for (int i = 0; i < q; i++) {
        Node* at = ceil_node(store, needs[i]);
        if (!at) {
            answers[i] = -1;
            continue;
        }
        int length = (int)at->key;
        if (--at->val == 0) drop_key(&store, length);
        answers[i] = length;
        if (length > needs[i]) {
            Node* rest = find_node(store, length - needs[i]);
            put_key(&store, length - needs[i], rest ? rest->val + 1 : 1);
        }
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* pieces = (int*)malloc(n * sizeof(int));
    int* needs = (int*)malloc(q * sizeof(int));
    int* answers = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &pieces[i]);
    for (int i = 0; i < q; i++) scanf("%d", &needs[i]);
    give_pieces(n, pieces, q, needs, answers);
    for (int i = 0; i < q; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
