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
/* Road i is roads[3*i..3*i+2] = u, v, len. */
long long cheapest_trip(int n, int m, const int* rate, const long long* price, const int* roads) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* seen = (int*)calloc(n + 1, sizeof(int));
    Item* heap = (Item*)malloc((11 * (2 * m + n) + 2) * sizeof(Item));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int u = roads[3 * (e / 2) + e % 2];
        next[e] = head[u];
        head[u] = e;
    }
    int size = 0;
    long long answer = -1;
    push(heap, &size, 0, 16 + 10);
    while (size > 0) {
        Item top = pop(heap, &size);
        int u = top.id / 16, k = top.id % 16;
        if (seen[u] >> k & 1) continue;
        seen[u] |= 1 << k;
        if (u == n) {
            answer = top.key;
            break;
        }
        int r = rate[u - 1];
        if (r && !(seen[u] >> r & 1)) push(heap, &size, top.key + price[u - 1], u * 16 + r);
        for (int e = head[u]; e >= 0; e = next[e]) {
            int v = roads[3 * (e / 2) + 1 - e % 2];
            long long length = roads[3 * (e / 2) + 2];
            if (!(seen[v] >> k & 1)) push(heap, &size, top.key + length * k, v * 16 + k);
        }
    }
    free(head);
    free(next);
    free(seen);
    free(heap);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* rate = (int*)malloc(n * sizeof(int));
    long long* price = (long long*)malloc(n * sizeof(long long));
    int* roads = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %lld", &rate[i], &price[i]);
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    printf("%lld\n", cheapest_trip(n, m, rate, price, roads));
    return 0;
}
