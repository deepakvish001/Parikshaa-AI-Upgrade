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

/* Writes parcels and room left for every bus; returns the number of buses. */
int load_buses(int q, char (*word)[8], const int* value, int* taken, int* room_left) {
    Node* waiting = NULL;
    int buses = 0;
    for (int i = 0; i < q; i++) {
        if (word[i][0] == 'p') {
            Node* at = find_node(waiting, value[i]);
            put_key(&waiting, value[i], at ? at->val + 1 : 1);
            continue;
        }
        int room = value[i], count = 0;
        Node* heavy;
        while ((heavy = floor_node(waiting, room)) != NULL) {
            room -= (int)heavy->key;
            count++;
            if (--heavy->val == 0) drop_key(&waiting, heavy->key);
        }
        taken[buses] = count;
        room_left[buses++] = room;
    }
    return buses;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    char (*word)[8] = malloc(q * sizeof(*word));
    int* value = (int*)malloc(q * sizeof(int));
    int* taken = (int*)malloc(q * sizeof(int));
    int* room_left = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%7s %d", word[i], &value[i]);
    int buses = load_buses(q, word, value, taken, room_left);
    for (int i = 0; i < buses; i++) printf("%d %d\n", taken[i], room_left[i]);
    return 0;
}
