#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long d; int s; } Item;
static Item heap[500000];
static int heap_size = 0;

static void push(long long d, int s) {
    int i = heap_size++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].s = s;
}

static Item pop(void) {
    Item top = heap[0], x = heap[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap[c + 1].d < heap[c].d) c++;
        if (heap[c].d >= x.d) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = x;
    return top;
}
/* Road i goes from u[i] to v[i], takes w[i] and has type t[i]. Return the least minutes or -1. */
long long quickest_trip(int n, int m, const int* u, const int* v, const int* w, const int* t) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[u[i]];
        head[u[i]] = i;
    }
    long long* best = (long long*)malloc(4 * (n + 1) * sizeof(long long));
    for (int i = 0; i < 4 * (n + 1); i++) best[i] = -1;
    best[4] = 0;
    push(0, 4);
    while (heap_size > 0) {
        Item top = pop();
        int node = top.s >> 2, used = top.s >> 1 & 1, last = top.s & 1;
        if (node == n) return top.d;
        if (top.d > best[top.s]) continue;
        for (int e = head[node]; e >= 0; e = next[e]) {
            int both = last & t[e];
            if (both && used) continue;
            int key = v[e] * 4 + 2 * (used | both) + t[e];
            long long d = top.d + w[e];
            if (best[key] < 0 || d < best[key]) {
                best[key] = d;
                push(d, key);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    int* t = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &w[i], &t[i]);
    printf("%lld\n", quickest_trip(n, m, u, v, w, t));
    return 0;
}
