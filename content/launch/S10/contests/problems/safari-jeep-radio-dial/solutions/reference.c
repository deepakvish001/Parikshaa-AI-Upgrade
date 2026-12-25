#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long d;
    int x;
} Item;

static int by_key(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static void push(Item* heap, int* len, long long d, int x) {
    int i = (*len)++;
    while (i > 0 && heap[(i - 1) / 2].d > d) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].d = d;
    heap[i].x = x;
}

static Item pop(Item* heap, int* len) {
    Item top = heap[0], last = heap[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int j = 2 * i + 1;
        if (j + 1 < *len && heap[j + 1].d < heap[j].d) j++;
        if (heap[j].d >= last.d) break;
        heap[i] = heap[j];
        i = j;
    }
    heap[i] = last;
    return top;
}

static int where(const long long* keys, int total, long long key) {
    return (int)((const long long*)bsearch(&key, keys, total, sizeof(long long), by_key) - keys);
}

static void link_to(int* head, int* next, int* to, long long* cost, int* used, int a, int b, long long t) {
    to[*used] = b;
    cost[*used] = t;
    next[*used] = head[a];
    head[a] = (*used)++;
}

/* Track i joins u[i] and v[i], takes w[i] minutes on channel c[i]. Returns the fewest minutes, or -1. */
long long quickest_drive(int n, int m, int s, const int* u, const int* v, const int* w, const int* c) {
    if (n == 1) return 0;
    const long long shift = 1LL << 30;
    int count = 2 * m + 1, total = 1;
    long long* keys = (long long*)malloc(count * sizeof(long long));
    keys[0] = shift + s;
    for (int i = 0; i < m; i++) {
        keys[2 * i + 1] = u[i] * shift + c[i];
        keys[2 * i + 2] = v[i] * shift + c[i];
    }
    qsort(keys, count, sizeof(long long), by_key);
    for (int i = 1; i < count; i++)
        if (keys[i] != keys[total - 1]) keys[total++] = keys[i];
    int edges = 2 * total + 2 * m + 1, used = 0, len = 0;
    int* head = (int*)malloc(total * sizeof(int));
    int* next = (int*)malloc(edges * sizeof(int));
    int* to = (int*)malloc(edges * sizeof(int));
    long long* cost = (long long*)malloc(edges * sizeof(long long));
    long long* dist = (long long*)malloc(total * sizeof(long long));
    Item* heap = (Item*)malloc((edges + 1) * sizeof(Item));
    for (int i = 0; i < total; i++) head[i] = -1, dist[i] = -1;
    for (int i = 1; i < total; i++) {
        if (keys[i] / shift == keys[i - 1] / shift) {
            long long turn = keys[i] - keys[i - 1];
            link_to(head, next, to, cost, &used, i, i - 1, turn);
            link_to(head, next, to, cost, &used, i - 1, i, turn);
        }
    }
    for (int i = 0; i < m; i++) {
        int a = where(keys, total, u[i] * shift + c[i]), b = where(keys, total, v[i] * shift + c[i]);
        link_to(head, next, to, cost, &used, a, b, w[i]);
        link_to(head, next, to, cost, &used, b, a, w[i]);
    }
    int start = where(keys, total, shift + s);
    long long answer = -1;
    dist[start] = 0;
    push(heap, &len, 0, start);
    while (len > 0) {
        Item top = pop(heap, &len);
        if (top.d != dist[top.x]) continue;
        if (keys[top.x] / shift == n) {
            answer = top.d;
            break;
        }
        for (int e = head[top.x]; e >= 0; e = next[e]) {
            int y = to[e];
            if (dist[y] < 0 || top.d + cost[e] < dist[y]) {
                dist[y] = top.d + cost[e];
                push(heap, &len, dist[y], y);
            }
        }
    }
    free(keys);
    free(head);
    free(next);
    free(to);
    free(cost);
    free(dist);
    free(heap);
    return answer;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    int* c = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &w[i], &c[i]);
    printf("%lld\n", quickest_drive(n, m, s, u, v, w, c));
    free(u);
    free(v);
    free(w);
    free(c);
    return 0;
}
