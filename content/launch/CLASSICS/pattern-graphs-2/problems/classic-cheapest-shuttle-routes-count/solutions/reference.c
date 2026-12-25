#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int u;
} Item;

static void push(Item* heap, int* size, long long d, int u) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].u = u;
}

static Item pop(Item* heap, int* size) {
    Item top = heap[0], last = heap[--(*size)];
    int i = 0;
    for (;;) {
        int child = 2 * i + 1;
        if (child >= *size) break;
        if (child + 1 < *size && heap[child + 1].d < heap[child].d) child++;
        if (heap[child].d >= last.d) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* Road i joins u[i] and v[i] and takes t[i]. Return the number of fastest routes, mod 1000000007. */
int count_routes(int n, int m, const int* u, const int* v, const int* t) {
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * m + 1, sizeof(int));
    int* to = (int*)calloc(2 * m + 1, sizeof(int));
    int* cost = (int*)calloc(2 * m + 1, sizeof(int));
    int edges = 0;
    for (int i = 0; i < m; i++) {
        to[++edges] = v[i];
        cost[edges] = t[i];
        next[edges] = first[u[i]];
        first[u[i]] = edges;
        to[++edges] = u[i];
        cost[edges] = t[i];
        next[edges] = first[v[i]];
        first[v[i]] = edges;
    }
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    int* ways = (int*)calloc(n + 1, sizeof(int));
    for (int x = 0; x <= n; x++) best[x] = 1000000000000000000LL;
    Item* heap = (Item*)malloc((2 * m + 2) * sizeof(Item));
    int size = 0;
    best[1] = 0;
    ways[1] = 1;
    push(heap, &size, 0, 1);
    while (size > 0) {
        Item top = pop(heap, &size);
        if (top.d > best[top.u]) continue;
        for (int e = first[top.u]; e; e = next[e]) {
            long long total = top.d + cost[e];
            if (total < best[to[e]]) {
                best[to[e]] = total;
                ways[to[e]] = ways[top.u];
                push(heap, &size, total, to[e]);
            } else if (total == best[to[e]]) {
                ways[to[e]] = (ways[to[e]] + ways[top.u]) % 1000000007;
            }
        }
    }
    int answer = ways[n];
    free(first);
    free(next);
    free(to);
    free(cost);
    free(best);
    free(ways);
    free(heap);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)calloc(m + 1, sizeof(int));
    int* v = (int*)calloc(m + 1, sizeof(int));
    int* t = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) if (scanf("%d %d %d", &u[i], &v[i], &t[i]) != 3) return 0;
    printf("%d\n", count_routes(n, m, u, v, t));
    return 0;
}
