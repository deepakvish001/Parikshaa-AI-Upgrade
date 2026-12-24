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

/* Writes the minute and the room of every passenger. */
void give_rooms(int m, int n, const int* t, const int* p, const int* d, long long* minute, int* room) {
    Node *vacant = NULL, *busy = NULL;
    const long long width = 65536;
    int free_count = m;
    long long now = 0;
    for (int r = 1; r <= m; r++) put_key(&vacant, r, 1);
    for (int i = 0; i < n; i++) {
        if (t[i] > now) now = t[i];
        Node* first = ceil_node(busy, 0);
        if (!free_count && first->key / width > now) now = first->key / width;
        while (first && first->key / width <= now) {
            put_key(&vacant, first->key % width, 1);
            free_count++;
            drop_key(&busy, first->key);
            first = ceil_node(busy, 0);
        }
        Node* ahead = ceil_node(vacant, p[i]);
        Node* behind = floor_node(vacant, p[i]);
        int chosen;
        if (!ahead || (behind && p[i] - behind->key <= ahead->key - p[i])) chosen = (int)behind->key;
        else chosen = (int)ahead->key;
        drop_key(&vacant, chosen);
        free_count--;
        put_key(&busy, (now + d[i]) * width + chosen, 1);
        minute[i] = now;
        room[i] = chosen;
    }
}

int main(void) {
    int m, n;
    if (scanf("%d %d", &m, &n) != 2) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    long long* minute = (long long*)malloc(n * sizeof(long long));
    int* room = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &p[i], &d[i]);
    give_rooms(m, n, t, p, d, minute, room);
    for (int i = 0; i < n; i++) printf("%lld %d\n", minute[i], room[i]);
    return 0;
}
