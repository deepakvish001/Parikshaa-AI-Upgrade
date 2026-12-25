#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define SLOTS (1 << 23)
static unsigned long long pairs[SLOTS];

/* is (x, y) stored? with put != 0 it is stored afterwards */
static int look(int x, int y, int put) {
    unsigned long long key = ((unsigned long long)x << 32) | (unsigned int)y;
    unsigned int at = (unsigned int)((key * 0x9E3779B97F4A7C15ULL) >> 41);
    while (pairs[at]) {
        if (pairs[at] == key) return 1;
        at = (at + 1) & (SLOTS - 1);
    }
    if (put) pairs[at] = key;
    return 0;
}

static int root(int* parent, int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

static int *names, *links, *head, used, room;

/* remember that club y is an enemy of root x, once */
static void meet(int x, int y) {
    if (look(x, y, 1)) return;
    if (used == room) {
        room *= 2;
        names = (int*)realloc(names, room * sizeof(int));
        links = (int*)realloc(links, room * sizeof(int));
    }
    names[used] = y;
    links[used] = head[x];
    head[x] = used++;
}

/* event i is (t[i], a[i], b[i]). Write Y or N for each event into out, then '\0'. */
void answer_events(int n, int q, const int* t, const int* a, const int* b, char* out) {
    int* parent = (int*)malloc((n + 1) * sizeof(int));
    int* weight = (int*)calloc(n + 1, sizeof(int));
    head = (int*)calloc(n + 1, sizeof(int));
    used = 1;
    room = 1024;
    names = (int*)malloc(room * sizeof(int));
    links = (int*)malloc(room * sizeof(int));
    for (int v = 0; v <= n; v++) parent[v] = v;
    for (int i = 0; i < q; i++) {
        int x = root(parent, a[i]), y = root(parent, b[i]);
        out[i] = 'Y';
        if (t[i] == 1) {
            if (x == y) {
                out[i] = 'N';
                continue;
            }
            meet(x, y);
            meet(y, x);
            weight[x]++;
            weight[y]++;
        } else if (x != y) {
            if (look(x, y, 0)) {
                out[i] = 'N';
                continue;
            }
            if (weight[x] < weight[y]) {
                int s = x;
                x = y;
                y = s;
            }
            parent[y] = x;
            weight[x] += weight[y];
            for (int e = head[y]; e; e = links[e]) {
                int other = root(parent, names[e]);
                meet(x, other);
                meet(other, x);
            }
        }
    }
    out[q] = '\0';
    free(parent); free(weight); free(head); free(names); free(links);
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* t = (int*)malloc(q * sizeof(int));
    int* a = (int*)malloc(q * sizeof(int));
    int* b = (int*)malloc(q * sizeof(int));
    char* out = (char*)malloc(q + 1);
    for (int i = 0; i < q; i++) scanf("%d %d %d", &t[i], &a[i], &b[i]);
    answer_events(n, q, t, a, b, out);
    puts(out);
    return 0;
}
