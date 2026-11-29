#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A small hash table with chaining. A deleted key stays in its chain, marked dead. */
#define BUCKETS 65536
typedef struct {
    char k[9];
    int v, alive, next;
} Node;

static Node nodes[40005];
static int head[BUCKETS], used, live;

static unsigned hash(const char *s) {
    unsigned h = 2166136261u;
    while (*s) h = (h ^ (unsigned char)*s++) * 16777619u;
    return h & (BUCKETS - 1);
}

static Node *find(const char *k, int create) {
    unsigned h = hash(k);
    for (int i = head[h]; i >= 0; i = nodes[i].next)
        if (strcmp(nodes[i].k, k) == 0) return &nodes[i];
    if (!create) return NULL;
    Node *nd = &nodes[used];
    strcpy(nd->k, k);
    nd->v = 0;
    nd->alive = 0;
    nd->next = head[h];
    head[h] = used++;
    return nd;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    memset(head, -1, sizeof(head));
    char *out = malloc((size_t)q * 12 + 1);
    size_t len = 0;
    char op[8], k[16];
    for (int i = 0; i < q; i++) {
        if (scanf("%7s", op) != 1) return 0;
        if (strcmp(op, "size") == 0) {
            len += (size_t)sprintf(out + len, "%d\n", live);
            continue;
        }
        if (scanf("%15s", k) != 1) return 0;
        if (strcmp(op, "set") == 0) {
            int v;
            if (scanf("%d", &v) != 1) return 0;
            Node *nd = find(k, 1);
            if (!nd->alive) { nd->alive = 1; live++; }
            nd->v = v;
        } else if (strcmp(op, "get") == 0) {
            Node *nd = find(k, 0);
            if (nd && nd->alive) len += (size_t)sprintf(out + len, "%d\n", nd->v);
            else len += (size_t)sprintf(out + len, "MISSING\n");
        } else if (strcmp(op, "del") == 0) {
            Node *nd = find(k, 0);
            if (nd && nd->alive) { nd->alive = 0; live--; len += (size_t)sprintf(out + len, "OK\n"); }
            else len += (size_t)sprintf(out + len, "MISSING\n");
        } else {
            Node *nd = find(k, 1);
            if (!nd->alive) { nd->alive = 1; nd->v = 0; live++; }
            nd->v++;
            len += (size_t)sprintf(out + len, "%d\n", nd->v);
        }
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
