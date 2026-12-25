#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NODES 120010
#define SLOTS 262144
/* children are found through one hash table keyed by (parent, name) */
typedef struct {
    int parent[NODES], folder[NODES], next[NODES], head[SLOTS], nodes;
    long long sum[NODES];
    char name[NODES][9];
} Folders;

Folders* folders_new(void) {
    Folders* f = (Folders*)calloc(1, sizeof(Folders));
    f->nodes = 2; /* node 1 is the root, 0 means none */
    f->folder[1] = 1;
    return f;
}

static unsigned slot(int parent, const char* name) {
    unsigned h = 2166136261u ^ (unsigned)parent;
    for (; *name; name++) h = (h ^ (unsigned char)*name) * 16777619u;
    return h & (SLOTS - 1);
}

static int child(Folders* f, int parent, const char* name) {
    int n = f->head[slot(parent, name)];
    while (n && (f->parent[n] != parent || strcmp(f->name[n], name) != 0)) n = f->next[n];
    return n;
}

static void hang(Folders* f, int n, int parent, const char* name) {
    unsigned s = slot(parent, name);
    f->parent[n] = parent;
    strcpy(f->name[n], name);
    f->next[n] = f->head[s];
    f->head[s] = n;
}

static void unhang(Folders* f, int n) {
    int* link = &f->head[slot(f->parent[n], f->name[n])];
    while (*link != n) link = &f->next[*link];
    *link = f->next[n];
}

static int split(const char* path, char names[8][9]) {
    int count = 0, length = 0;
    for (const char* c = path + 1; *c; c++) {
        if (*c == '/') {
            names[count++][length] = 0;
            length = 0;
        } else {
            names[count][length++] = *c;
        }
    }
    if (length) names[count++][length] = 0;
    return count;
}

/* the node reached by the first `count` names, or 0 */
static int walk(Folders* f, char names[8][9], int count) {
    int node = 1;
    for (int i = 0; i < count && node; i++) node = child(f, node, names[i]);
    return node;
}

static void spread(Folders* f, int node, long long change) {
    for (; node; node = f->parent[node]) f->sum[node] += change;
}

int save(Folders* f, const char* path, int amount) {
    char names[8][9];
    int count = split(path, names), node = 1;
    for (int i = 0; i < count; i++) {
        node = child(f, node, names[i]);
        if (!node) break;
        if (f->folder[node] == (i == count - 1)) return 0;
    }
    node = 1;
    for (int i = 0; i < count; i++) {
        int next = child(f, node, names[i]);
        if (!next) {
            next = f->nodes++;
            f->folder[next] = i < count - 1;
            hang(f, next, node, names[i]);
        }
        node = next;
    }
    spread(f, node, amount - f->sum[node]);
    return 1;
}

long long total(Folders* f, const char* path) {
    char names[8][9];
    int count = split(path, names);
    int node = walk(f, names, count);
    return node ? f->sum[node] : 0;
}

int move(Folders* f, const char* src, const char* dst) {
    char a[8][9], b[8][9];
    int na = split(src, a), nb = split(dst, b);
    int node = walk(f, a, na), parent = walk(f, b, nb - 1);
    int inside = nb >= na;
    for (int i = 0; i < na && inside; i++) inside = strcmp(a[i], b[i]) == 0;
    if (!node || !parent || !f->folder[parent] || child(f, parent, b[nb - 1]) || inside) return 0;
    spread(f, f->parent[node], -f->sum[node]);
    unhang(f, node);
    hang(f, node, parent, b[nb - 1]);
    spread(f, parent, f->sum[node]);
    return 1;
}

int main(void) {
    int q, amount;
    char op, path[64], dst[64];
    if (scanf("%d", &q) != 1) return 0;
    Folders* f = folders_new();
    while (q-- && scanf(" %c %63s", &op, path) == 2) {
        if (op == 'T') printf("%lld\n", total(f, path));
        else if (op == 'S') {
            if (scanf("%d", &amount) == 1) printf("%d\n", save(f, path, amount));
        } else if (scanf("%63s", dst) == 1) {
            printf("%d\n", move(f, path, dst));
        }
    }
    return 0;
}
