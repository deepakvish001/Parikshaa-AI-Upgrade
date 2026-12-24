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

static void change(Node** count, int size, int step) {
    Node* at = find_node(*count, size);
    int now = (at ? at->val : 0) + step;
    if (now) put_key(count, size, now);
    else drop_key(count, size);
}

/* Writes the longest block and how many there are after each change. */
void longest_blocks(int len, int q, char (*ops)[8], const int* at, int* longest, int* how_many) {
    Node *posts = NULL, *count = NULL;
    put_key(&posts, 0, 1);
    put_key(&posts, len, 1);
    put_key(&count, len, 1);
    for (int i = 0; i < q; i++) {
        int x = at[i];
        int l = (int)floor_node(posts, x - 1)->key, r = (int)ceil_node(posts, x + 1)->key;
        if (ops[i][0] == 'a') {
            change(&count, r - l, -1);
            change(&count, x - l, 1);
            change(&count, r - x, 1);
            put_key(&posts, x, 1);
        } else {
            change(&count, x - l, -1);
            change(&count, r - x, -1);
            change(&count, r - l, 1);
            drop_key(&posts, x);
        }
        Node* top = floor_node(count, len);
        longest[i] = (int)top->key;
        how_many[i] = top->val;
    }
}

int main(void) {
    int len, q;
    if (scanf("%d %d", &len, &q) != 2) return 0;
    char (*ops)[8] = malloc(q * sizeof(*ops));
    int* at = (int*)malloc(q * sizeof(int));
    int* longest = (int*)malloc(q * sizeof(int));
    int* how_many = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%7s %d", ops[i], &at[i]);
    longest_blocks(len, q, ops, at, longest, how_many);
    for (int i = 0; i < q; i++) printf("%d %d\n", longest[i], how_many[i]);
    return 0;
}
