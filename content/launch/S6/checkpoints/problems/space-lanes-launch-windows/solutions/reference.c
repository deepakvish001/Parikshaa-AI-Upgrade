#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int x;
} Item;

static void heap_push(Item* h, int* n, Item v) {
    int i = (*n)++;
    while (i > 0 && v.d < h[(i - 1) / 2].d) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = v;
}

static Item heap_pop(Item* h, int* n) {
    Item top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int c = 2 * i + 1;
        if (c + 1 < *n && h[c + 1].d < h[c].d) c++;
        if (h[c].d >= last.d) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}

/* lanes holds m rows of u, v, t, p. Returns the earliest minute on planet n, or -1. */
long long earliest_arrival(int n, int m, int (*lanes)[4]) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* nxt = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        int from = lanes[i / 2][i % 2];
        nxt[i] = head[from];
        head[from] = i;
    }
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    char* done = (char*)calloc(n + 1, 1);
    Item* h = (Item*)malloc((2 * m + 2) * sizeof(Item));
    int size = 0;
    for (int i = 0; i <= n; i++) best[i] = -1;
    best[1] = 0;
    Item start = {0, 1};
    heap_push(h, &size, start);
    while (size > 0) {
        Item top = heap_pop(h, &size);
        if (done[top.x]) continue;
        done[top.x] = 1;
        for (int i = head[top.x]; i >= 0; i = nxt[i]) {
            int y = lanes[i / 2][1 - i % 2], t = lanes[i / 2][2], p = lanes[i / 2][3];
            long long arrive = (top.d + p - 1) / p * p + t;
            if (best[y] < 0 || arrive < best[y]) {
                best[y] = arrive;
                Item v = {arrive, y};
                heap_push(h, &size, v);
            }
        }
    }
    long long answer = best[n];
    free(head);
    free(nxt);
    free(best);
    free(done);
    free(h);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int (*lanes)[4] = malloc((m + 1) * sizeof(*lanes));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &lanes[i][0], &lanes[i][1], &lanes[i][2], &lanes[i][3]);
    printf("%lld\n", earliest_arrival(n, m, lanes));
    return 0;
}
