#include <math.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct {
    double key;
    int node;
} Item;

static int by_key(const void* a, const void* b) {
    double p = ((const Item*)a)->key, q = ((const Item*)b)->key;
    return (p > q) - (p < q);
}

static void push(Item* heap, int* size, double key, int node) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].key > key) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].key = key;
    heap[i].node = node;
}

static Item pop(Item* heap, int* size) {
    Item top = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1].key < heap[c].key) c++;
        if (heap[c].key >= last.key) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

/* grooves[i] holds x, y and r. Return the length, or -1. */
double shortest_walk(int n, int grooves[][3]) {
    if (n == 1) return 0;
    const double PI = acos(-1.0);
    /* a node lies on two circles: at most 4 links, two from each */
    int limit = n * (n - 1) + 2, room = 2 * n;
    Item* on = malloc(sizeof(Item) * n * room);
    int* count = calloc(n, sizeof(int));
    int (*to)[4] = malloc(sizeof(*to) * limit);
    double (*cost)[4] = malloc(sizeof(*cost) * limit);
    int* degree = calloc(limit, sizeof(int));
    on[0].key = 0;
    on[0].node = 0;
    count[0] = 1;
    on[(n - 1) * room].key = 0;
    on[(n - 1) * room].node = 1;
    count[n - 1] = 1;
    int nodes = 2;
    for (int i = 0; i < n; i++) {
        long long x = grooves[i][0], y = grooves[i][1], r = grooves[i][2];
        for (int j = i + 1; j < n; j++) {
            long long dx = grooves[j][0] - x, dy = grooves[j][1] - y, s = grooves[j][2];
            long long dd = dx * dx + dy * dy;
            if (dd == 0 || dd < (r - s) * (r - s) || dd > (r + s) * (r + s)) continue;
            long long along = dd + r * r - s * s;
            double height = sqrt((double)(4 * dd * r * r - along * along));
            for (int k = 0; k < 2; k++) {
                double side = k == 0 ? height : -height;
                double px = (double)(along * dx) - side * dy;
                double py = (double)(along * dy) + side * dx;
                Item* a = &on[i * room + count[i]++];
                Item* b = &on[j * room + count[j]++];
                a->key = atan2(py, px);
                b->key = atan2(py - 2.0 * dd * dy, px - 2.0 * dd * dx);
                a->node = b->node = nodes++;
            }
        }
    }
    for (int i = 0; i < n; i++) {
        Item* ring = on + i * room;
        int m = count[i];
        qsort(ring, m, sizeof(Item), by_key);
        for (int k = 0; k < m; k++) {
            int p = ring[(k + m - 1) % m].node, q = ring[k].node;
            double turn = ring[k].key - ring[(k + m - 1) % m].key;
            if (turn < 0) turn += 2 * PI;
            double w = grooves[i][2] * turn;
            if (p == q) continue;
            to[p][degree[p]] = q;
            cost[p][degree[p]++] = w;
            to[q][degree[q]] = p;
            cost[q][degree[q]++] = w;
        }
    }
    double* dist = malloc(sizeof(double) * nodes);
    for (int i = 0; i < nodes; i++) dist[i] = 1e18;
    dist[0] = 0;
    Item* heap = malloc(sizeof(Item) * (4 * nodes + 1));
    int size = 0;
    double answer = -1;
    push(heap, &size, 0, 0);
    while (size > 0) {
        Item top = pop(heap, &size);
        int p = top.node;
        if (p == 1) {
            answer = top.key;
            break;
        }
        if (top.key > dist[p]) continue;
        for (int e = 0; e < degree[p]; e++) {
            int q = to[p][e];
            if (top.key + cost[p][e] < dist[q]) {
                dist[q] = top.key + cost[p][e];
                push(heap, &size, dist[q], q);
            }
        }
    }
    free(on);
    free(count);
    free(to);
    free(cost);
    free(degree);
    free(dist);
    free(heap);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int grooves[200][3];
    for (int i = 0; i < n; i++) scanf("%d %d %d", &grooves[i][0], &grooves[i][1], &grooves[i][2]);
    double answer = shortest_walk(n, grooves);
    if (answer < 0) printf("-1\n");
    else printf("%.9f\n", answer);
    return 0;
}
