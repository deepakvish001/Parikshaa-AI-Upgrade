#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { int place, level; } Key;
typedef struct { long long d; int x; } Item;
static int by_key(const void *a, const void *b) {
    const Key *p = a, *q = b;
    if (p->place != q->place) return p->place - q->place;
    return (p->level > q->level) - (p->level < q->level);
}
static Item heap[600000];
static int filled = 0;
static void push(long long d, int x) {
    int i = filled++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}
static Item pop(void) {
    Item top = heap[0], last = heap[--filled];
    int i = 0;
    while (2 * i + 1 < filled) {
        int c = 2 * i + 1;
        if (c + 1 < filled && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= last.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
static Key keys[100005];
static int head[100005], nxt[400005], to_[400005], cost_[400005], used = 0;
static long long dist[100005];
static void edge(int a, int b, int c) {
    to_[used] = b;
    cost_[used] = c;
    nxt[used] = head[a];
    head[a] = used++;
}

long long fastest_trip(int n, int m, int roads[][4]) {
    if (n == 1) return 0;
    int count = 0, total = 0;
    keys[count].place = 1;
    keys[count++].level = 0;
    for (int i = 0; i < m; i++)
        for (int side = 0; side < 2; side++) {
            keys[count].place = roads[i][side];
            keys[count++].level = roads[i][2];
        }
    qsort(keys, count, sizeof(Key), by_key);
    for (int i = 0; i < count; i++)
        if (total == 0 || by_key(&keys[total - 1], &keys[i]) != 0) keys[total++] = keys[i];
    for (int i = 0; i < total; i++) {
        head[i] = -1;
        dist[i] = -1;
    }
    for (int i = 1; i < total; i++)
        if (keys[i].place == keys[i - 1].place) {
            edge(i - 1, i, keys[i].level - keys[i - 1].level);
            edge(i, i - 1, 0);
        }
    for (int i = 0; i < m; i++) {
        Key a = {roads[i][0], roads[i][2]}, b = {roads[i][1], roads[i][2]};
        int x = (int)((Key *)bsearch(&a, keys, total, sizeof(Key), by_key) - keys);
        int y = (int)((Key *)bsearch(&b, keys, total, sizeof(Key), by_key) - keys);
        edge(x, y, roads[i][3]);
        edge(y, x, roads[i][3]);
    }
    Key s = {1, 0};
    int start = (int)((Key *)bsearch(&s, keys, total, sizeof(Key), by_key) - keys);
    dist[start] = 0;
    push(0, start);
    while (filled > 0) {
        Item top = pop();  // viz: pop
        int x = top.x;
        if (top.d > dist[x]) continue;
        if (keys[x].place == n) return top.d;
        for (int e = head[x]; e >= 0; e = nxt[e]) {
            int y = to_[e];
            if (dist[y] < 0 || top.d + cost_[e] < dist[y]) {
                dist[y] = top.d + cost_[e];
                push(dist[y], y);
            }
        }
    }
    return -1;
}

int main(void) {
    static int roads[50005][4];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d %d %d", &roads[i][0], &roads[i][1], &roads[i][2], &roads[i][3]) != 4) return 0;
    printf("%lld\n", fastest_trip(n, m, roads));
    return 0;
}
