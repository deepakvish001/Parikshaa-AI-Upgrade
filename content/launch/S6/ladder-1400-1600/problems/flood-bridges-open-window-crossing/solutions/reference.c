#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long key;
    int id;
} Item;

static void push(Item* h, int* n, long long key, int id) {
    int i = (*n)++;
    while (i > 0 && h[(i - 1) / 2].key > key) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i].key = key;
    h[i].id = id;
}

static Item pop(Item* h, int* n) {
    Item top = h[0], last = h[--(*n)];
    int i = 0;
    while (2 * i + 1 < *n) {
        int c = 2 * i + 1;
        if (c + 1 < *n && h[c + 1].key < h[c].key) c++;
        if (h[c].key >= last.key) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}
/* Bridge i is b[5*i..5*i+4] = u, v, w, a, b. */
long long earliest_arrival(int n, int m, const long long* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    Item* heap = (Item*)malloc((2 * m + 2) * sizeof(Item));
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) {
        head[i] = -1;
        best[i] = -1;
    }
    for (int e = 0; e < 2 * m; e++) {
        int u = (int)b[5 * (e / 2) + (e % 2)];
        next[e] = head[u];
        head[u] = e;
    }
    int size = 0;
    push(heap, &size, 0, 1);
    while (size > 0) {
        Item top = pop(heap, &size);
        int u = top.id;
        long long t = top.key;
        if (best[u] >= 0) continue;
        best[u] = t;
        for (int e = head[u]; e >= 0; e = next[e]) {
            const long long* x = b + 5 * (e / 2);
            int v = (int)x[1 - e % 2];
            long long w = x[2], a = x[3], c = x[4];
            if (w > a || best[v] >= 0) continue;
            long long r = t % (a + c);
            long long start = r + w <= a ? t : t - r + a + c;
            push(heap, &size, start + w, v);
        }
    }
    long long answer = best[n];
    free(head);
    free(next);
    free(heap);
    free(best);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* b = (long long*)malloc((5 * m + 1) * sizeof(long long));
    for (int i = 0; i < 5 * m; i++) scanf("%lld", &b[i]);
    printf("%lld\n", earliest_arrival(n, m, b));
    return 0;
}
