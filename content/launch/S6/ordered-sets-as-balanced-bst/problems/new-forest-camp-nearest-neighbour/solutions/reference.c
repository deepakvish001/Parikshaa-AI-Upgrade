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

/* Writes into answers[i] the distance from camp i to the nearest earlier camp, or -1. */
void nearest_camps(int n, const int* spots, int* answers) {
    Node* camps = NULL;
    for (int i = 0; i < n; i++) {
        int x = spots[i];
        Node* ahead = ceil_node(camps, x);
        Node* behind = floor_node(camps, x);
        int best = -1;
        if (ahead) best = (int)ahead->key - x;
        if (behind && (best < 0 || x - behind->key < best)) best = x - (int)behind->key;
        put_key(&camps, x, 1);
        answers[i] = best;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* spots = (int*)malloc(n * sizeof(int));
    int* answers = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &spots[i]);
    nearest_camps(n, spots, answers);
    for (int i = 0; i < n; i++) printf("%d ", answers[i]);
    printf("\n");
    return 0;
}
