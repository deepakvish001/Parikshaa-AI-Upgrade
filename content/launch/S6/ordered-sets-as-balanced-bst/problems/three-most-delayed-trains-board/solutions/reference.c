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

/* Prints the board for every "board" message. */
void late_board(int q, char (*word)[8], const int* t, const int* m) {
    static long long late[100001];
    Node* order = NULL;
    const long long width = 1000000;
    for (int i = 0; i < q; i++) {
        if (word[i][0] == 'b') {
            Node* at = order ? ceil_node(order, -1000000000000000LL) : NULL;
            if (!at) printf("-1");
            for (int k = 0; k < 3 && at; k++) {
                long long train = ((at->key % width) + width) % width;
                printf("%lld ", train);
                at = ceil_node(order, at->key + 1);
            }
            printf("\n");
            continue;
        }
        long long total = m[i];
        if (late[t[i]]) {
            drop_key(&order, -late[t[i]] * width + t[i]);
            total += late[t[i]];
            late[t[i]] = 0;
        }
        if (word[i][0] == 'd') {
            late[t[i]] = total;
            put_key(&order, -total * width + t[i], 1);
        }
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char (*word)[8] = malloc(q * sizeof(*word));
    int* t = (int*)calloc(q, sizeof(int));
    int* m = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < q; i++) {
        scanf("%7s", word[i]);
        if (word[i][0] != 'b') scanf("%d", &t[i]);
        if (word[i][0] == 'd') scanf("%d", &m[i]);
    }
    late_board(q, word, t, m);
    return 0;
}
