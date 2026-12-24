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

/* Writes the pieces and the kilometres of g after each order. */
void guard_path(int n, int q, const int* l, const int* r, const int* g, int* pieces, int* share) {
    static int held[100001];
    Node* owner = NULL;
    int count = 1;
    held[0] = n;
    put_key(&owner, 1, 0);
    for (int i = 0; i < q; i++) {
        long long edges[2] = {l[i], (long long)r[i] + 1};
        for (int k = 0; k < 2; k++) {
            long long x = edges[k];
            if (x <= n && !find_node(owner, x)) {
                put_key(&owner, x, floor_node(owner, x)->val);
                count++;
            }
        }
        Node* at = find_node(owner, l[i]);
        while (at && at->key <= r[i]) {
            long long start = at->key;
            int who = at->val;
            Node* after = ceil_node(owner, start + 1);
            long long end = after ? after->key : (long long)n + 1;
            held[who] -= (int)(end - start);
            drop_key(&owner, start);
            count--;
            at = after;
        }
        put_key(&owner, l[i], g[i]);
        count++;
        held[g[i]] += r[i] - l[i] + 1;
        Node* right = ceil_node(owner, (long long)l[i] + 1);
        if (right && right->val == g[i]) { drop_key(&owner, right->key); count--; }
        Node* left = floor_node(owner, (long long)l[i] - 1);
        if (left && left->val == g[i]) { drop_key(&owner, l[i]); count--; }
        pieces[i] = count;
        share[i] = held[g[i]];
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* l = (int*)malloc(q * sizeof(int));
    int* r = (int*)malloc(q * sizeof(int));
    int* g = (int*)malloc(q * sizeof(int));
    int* pieces = (int*)malloc(q * sizeof(int));
    int* share = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d %d %d", &l[i], &r[i], &g[i]);
    guard_path(n, q, l, r, g, pieces, share);
    for (int i = 0; i < q; i++) printf("%d %d\n", pieces[i], share[i]);
    return 0;
}
