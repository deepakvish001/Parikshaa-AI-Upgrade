#include <limits.h>

typedef struct { long long cost; int used, node; } Item;

static int better(Item a, Item b) { return a.cost < b.cost || (a.cost == b.cost && a.used > b.used); }

static int most_bridges(int n, const int* head, const int* nxt, const int* to, const int* len, const int* wood, long long fee, Item* heap) {
    long long* cost = malloc((n + 1) * sizeof(long long));
    int* used = calloc(n + 1, sizeof(int));
    int size = 0, answer = n + 1;
    for (int i = 0; i <= n; i++) cost[i] = LLONG_MAX;
    cost[1] = 0;
    heap[size++] = (Item){0, 0, 1};
    while (size) {
        Item top = heap[0], last = heap[--size];
        int i = 0;
        while (2 * i + 1 < size) {
            int c = 2 * i + 1;
            if (c + 1 < size && better(heap[c + 1], heap[c])) c++;
            if (!better(heap[c], last)) break;
            heap[i] = heap[c];
            i = c;
        }
        heap[i] = last;
        int u = top.node;
        if (top.cost != cost[u] || top.used != used[u]) continue;
        if (u == n) { answer = used[u]; break; }
        for (int e = head[u]; e >= 0; e = nxt[e]) {
            Item x = {top.cost + len[e] + fee * wood[e], used[u] + wood[e], to[e]};
            if (x.cost < cost[x.node] || (x.cost == cost[x.node] && x.used > used[x.node])) {
                cost[x.node] = x.cost;
                used[x.node] = x.used;
                int j = size++;
                while (j && better(x, heap[(j - 1) / 2])) {
                    heap[j] = heap[(j - 1) / 2];
                    j = (j - 1) / 2;
                }
                heap[j] = x;
            }
        }
    }
    free(cost);
    free(used);
    return answer;
}

/* road i joins u[i] and v[i]. Returns the smallest fee, or -1. */
long long smallest_fee(int n, int m, const int* u, const int* v, const int* length, const int* is_wood, int limit) {
    int* head = malloc((n + 1) * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* len = malloc((2 * m + 1) * sizeof(int));
    int* wood = malloc((2 * m + 1) * sizeof(int));
    Item* heap = malloc((4 * m + 2) * sizeof(Item));
    long long low = 0, high = 1;
    int edges = 0;
    memset(head, -1, (n + 1) * sizeof(int));
    for (int i = 0; i < m; i++) {
        to[edges] = v[i]; len[edges] = length[i]; wood[edges] = is_wood[i]; nxt[edges] = head[u[i]]; head[u[i]] = edges++;
        to[edges] = u[i]; len[edges] = length[i]; wood[edges] = is_wood[i]; nxt[edges] = head[v[i]]; head[v[i]] = edges++;
        high += length[i];
    }
    if (most_bridges(n, head, nxt, to, len, wood, high, heap) > limit) return -1;
    while (low < high) {
        long long mid = (low + high) / 2;
        if (most_bridges(n, head, nxt, to, len, wood, mid, heap) <= limit) high = mid;
        else low = mid + 1;
    }
    return low;
}

int main(void) {
    int n, m, limit;
    if (scanf("%d %d %d", &n, &m, &limit) != 3) return 0;
    int* u = malloc((m + 1) * sizeof(int));
    int* v = malloc((m + 1) * sizeof(int));
    int* len = malloc((m + 1) * sizeof(int));
    int* wood = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &len[i], &wood[i]);
    printf("%lld\n", smallest_fee(n, m, u, v, len, wood, limit));
    return 0;
}
