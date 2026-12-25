#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t; int at; } Item;
static Item heap[60005];
static int heap_size = 0;

static void push(long long t, int at) {
    int i = ++heap_size;
    while (i > 1 && heap[i / 2].t > t) {
        heap[i] = heap[i / 2];
        i /= 2;
    }
    heap[i].t = t;
    heap[i].at = at;
}

static Item pop(void) {
    Item top = heap[1], last = heap[heap_size--];
    int i = 1;
    while (2 * i <= heap_size) {
        int j = 2 * i;
        if (j < heap_size && heap[j + 1].t < heap[j].t) j++;
        if (heap[j].t >= last.t) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = last;
    return top;
}

/* lanes holds m groups x, y, w, p, c. Returns the earliest arrival at n or -1. */
long long fastest_walk(int n, int m, const int* lanes) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        best[i] = -1;
    }
    for (int e = 0; e < 2 * m; e++) {
        int from = lanes[5 * (e / 2) + e % 2];
        nxt[e] = head[from];
        head[from] = e;
    }
    best[1] = 0;
    push(0, 1);
    while (heap_size > 0) {
        Item top = pop();
        long long t = top.t;
        if (top.at == n) return t;
        if (t > best[top.at]) continue;
        for (int e = head[top.at]; e >= 0; e = nxt[e]) {
            const int* l = lanes + 5 * (e / 2);
            int to = l[1 - e % 2];
            long long cycle = l[3] + l[4], r = t % cycle;
            long long arrive = (r < l[3] ? t : t + cycle - r) + l[2];
            if (best[to] < 0 || arrive < best[to]) {
                best[to] = arrive;
                push(arrive, to);
            }
        }
    }
    return -1;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* lanes = (int*)malloc((5 * m + 1) * sizeof(int));
    for (int i = 0; i < 5 * m; i++) scanf("%d", &lanes[i]);
    printf("%lld\n", fastest_walk(n, m, lanes));
    free(lanes);
    return 0;
}
