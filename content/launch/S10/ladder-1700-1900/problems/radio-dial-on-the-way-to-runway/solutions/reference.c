#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long time; int at; } Item;
static Item heap[400000];
static int heap_size = 0;
static void push(long long time, int at) {
    int i = heap_size++;
    while (i && heap[(i - 1) / 2].time > time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].time = time;
    heap[i].at = at;
}
static Item pop(void) {
    Item top = heap[0], last = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].time < heap[c].time) c++;
        if (heap[c].time >= last.time) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
static int key_cmp(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y;
}
static long long keys[60001];
static int states = 0;
static int state_id(int x, int f) {
    long long want = (long long)x * 2000000 + f;
    int lo = 0, hi = states - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < want) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}
static int head[60001], nxt_edge[200000], to_of[200000], count_edges = 0;
static long long cost_of[200000];
static void link_states(int a, int b, long long cost) {
    to_of[count_edges] = b;
    cost_of[count_edges] = cost;
    nxt_edge[count_edges] = head[a];
    head[a] = count_edges++;
}
/* Taxiway i is (u[i], v[i], t[i], f[i]). Return the smallest total time, or -1. */
long long fastest_taxi(int n, int s, int up, int down, int m, const int* u, const int* v, const int* t, const int* f) {
    if (n == 1) return 0;
    int total = 0;
    keys[total++] = 2000000LL + s;
    for (int i = 0; i < m; i++) {
        keys[total++] = (long long)u[i] * 2000000 + f[i];
        keys[total++] = (long long)v[i] * 2000000 + f[i];
    }
    qsort(keys, total, sizeof(long long), key_cmp);
    for (int i = 0; i < total; i++)
        if (i == 0 || keys[i] != keys[i - 1]) keys[states++] = keys[i];
    for (int i = 0; i < states; i++) head[i] = -1;
    for (int i = 1; i < states; i++) {
        if (keys[i] / 2000000 != keys[i - 1] / 2000000) continue;
        long long gap = keys[i] - keys[i - 1];
        link_states(i - 1, i, gap * up);
        link_states(i, i - 1, gap * down);
    }
    for (int i = 0; i < m; i++) {
        int a = state_id(u[i], f[i]), b = state_id(v[i], f[i]);
        link_states(a, b, t[i]);
        link_states(b, a, t[i]);
    }
    long long* best = malloc(states * sizeof(long long));
    for (int i = 0; i < states; i++) best[i] = -1;
    int start = state_id(1, s);
    best[start] = 0;
    push(0, start);
    while (heap_size) {
        Item top = pop();
        if (top.time > best[top.at]) continue;
        if (keys[top.at] / 2000000 == n) return top.time;
        for (int e = head[top.at]; e >= 0; e = nxt_edge[e]) {
            long long next = top.time + cost_of[e];
            if (best[to_of[e]] < 0 || next < best[to_of[e]]) {
                best[to_of[e]] = next;
                push(next, to_of[e]);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m, s, up, down;
    if (scanf("%d %d %d %d %d", &n, &m, &s, &up, &down) != 5) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* t = malloc((m + 1) * sizeof(int));
    int* f = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &t[i], &f[i]);
    printf("%lld\n", fastest_taxi(n, s, up, down, m, u, v, t, f));
    return 0;
}
