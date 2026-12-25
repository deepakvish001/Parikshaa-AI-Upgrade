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
/* Flight i goes from from[i] to to[i] for price[i]. Writes the answer of airport v into best[v - 1]. */
void cheapest_fares(int n, int m, const long long* fee, const int* from, const int* to, const long long* price,
                    long long* best) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    Item* heap = (Item*)malloc((m + 2) * sizeof(Item));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[from[i]];
        head[from[i]] = i;
    }
    for (int i = 0; i < n; i++) best[i] = -1;
    int size = 0;
    push(heap, &size, 0, 1);
    while (size > 0) {
        Item top = pop(heap, &size);
        int u = top.id;
        if (best[u - 1] >= 0) continue;
        best[u - 1] = top.key;
        long long extra = u != 1 ? fee[u - 1] : 0;
        for (int e = head[u]; e >= 0; e = next[e])
            if (best[to[e] - 1] < 0) push(heap, &size, top.key + extra + price[e], to[e]);
    }
    free(head);
    free(next);
    free(heap);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* fee = (long long*)malloc(n * sizeof(long long));
    long long* price = (long long*)malloc((m + 1) * sizeof(long long));
    long long* best = (long long*)calloc(n, sizeof(long long));
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* to = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &fee[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %lld", &from[i], &to[i], &price[i]);
    cheapest_fares(n, m, fee, from, to, price, best);
    for (int i = 0; i < n; i++) printf("%lld%c", best[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
