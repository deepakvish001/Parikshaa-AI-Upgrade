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

/* Writes the bonus total after each change into answers. */
void top_third(int q, char (*word)[8], const int* v, long long* answers) {
    Node *top = NULL, *rest = NULL;
    int in_top = 0, in_rest = 0;
    long long total = 0;
    for (int i = 0; i < q; i++) {
        long long x = v[i];
        Node* low = ceil_node(top, 0);
        if (word[i][0] == 'a') {
            if (low && x > low->key) { change(&top, x, 1); in_top++; total += x; }
            else { change(&rest, x, 1); in_rest++; }
        } else if (low && x >= low->key) {
            change(&top, x, -1); in_top--; total -= x;
        } else {
            change(&rest, x, -1); in_rest--;
        }
        int need = (in_top + in_rest + 2) / 3;
        while (in_top < need) {
            long long w = floor_node(rest, 2000000000LL)->key;
            change(&rest, w, -1);
            change(&top, w, 1);
            in_top++; in_rest--; total += w;
        }
        while (in_top > need) {
            long long w = ceil_node(top, 0)->key;
            change(&top, w, -1);
            change(&rest, w, 1);
            in_top--; in_rest++; total -= w;
        }
        answers[i] = total;
    }
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char (*word)[8] = malloc(q * sizeof(*word));
    int* v = (int*)malloc(q * sizeof(int));
    long long* answers = (long long*)malloc(q * sizeof(long long));
    for (int i = 0; i < q; i++) scanf("%7s %d", word[i], &v[i]);
    top_third(q, word, v, answers);
    for (int i = 0; i < q; i++) printf("%lld\n", answers[i]);
    return 0;
}
