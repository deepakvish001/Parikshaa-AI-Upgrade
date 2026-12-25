#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int set, mark, depth, next; } Entry;

#define SLOTS (1 << 23)

static int table[SLOTS];
static Entry pool[200005];

static unsigned slot_of(int set, int mark) {
    unsigned long long x = ((unsigned long long)set << 32) | (unsigned)mark;
    x *= 0x9E3779B97F4A7C15ULL;
    return (unsigned)(x >> 41);
}

/* The entry of this mark in this set, or 0. */
static int lookup(int set, int mark) {
    unsigned s = slot_of(set, mark);
    while (table[s]) {
        Entry* e = &pool[table[s]];
        if (e->set == set && e->mark == mark) return table[s];
        s = (s + 1) & (SLOTS - 1);
    }
    return 0;
}

static void enter(int id) {
    unsigned s = slot_of(pool[id].set, pool[id].mark);
    while (table[s]) s = (s + 1) & (SLOTS - 1);
    table[s] = id;
}

/* parent[i] and mark[i] are for chamber i (index 0 unused). Writes n answers. */
void shortest_pipes(int n, const int* parent, const int* mark, int* answer) {
    const int far = 1000000000;
    int* depth = (int*)calloc(n + 1, sizeof(int));
    int* best = (int*)calloc(n + 1, sizeof(int));
    int* holder = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* size = (int*)calloc(n + 1, sizeof(int));
    for (int v = 1; v <= n; v++) {
        if (v > 1) depth[v] = depth[parent[v]] + 1;
        best[v] = far;
        holder[v] = v;
        pool[v].set = v;
        pool[v].mark = mark[v];
        pool[v].depth = depth[v];
        pool[v].next = 0;
        head[v] = v;
        size[v] = 1;
        enter(v);
    }
    for (int v = n; v > 1; v--) {
        int p = parent[v];
        int big = holder[p], small = holder[v];
        if (size[big] < size[small]) {
            int other = big;
            big = small;
            small = other;
        }
        int found = best[p] < best[v] ? best[p] : best[v];
        for (int id = head[small], after; id; id = after) {
            after = pool[id].next;
            int there = lookup(big, pool[id].mark);
            if (there) {
                int d = pool[id].depth + pool[there].depth - 2 * depth[p];
                if (d < found) found = d;
                if (pool[id].depth < pool[there].depth) pool[there].depth = pool[id].depth;
            } else {
                pool[id].set = big;
                pool[id].next = head[big];
                head[big] = id;
                size[big]++;
                enter(id);
            }
        }
        best[p] = found;
        holder[p] = big;
    }
    for (int v = 1; v <= n; v++) answer[v - 1] = best[v] < far ? best[v] : -1;
    free(depth);
    free(best);
    free(holder);
    free(head);
    free(size);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* mark = (int*)calloc(n + 1, sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &mark[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &parent[i]);
    shortest_pipes(n, parent, mark, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 < n ? ' ' : '\n');
    free(mark);
    free(parent);
    free(answer);
    return 0;
}
