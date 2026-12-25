#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    int cost, village;
} Item;

static int smaller(Item a, Item b) {
    return a.cost < b.cost || (a.cost == b.cost && a.village < b.village);
}

static void push(Item* h, int* len, Item it) {
    int i = (*len)++;
    while (i > 0 && smaller(it, h[(i - 1) / 2])) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = it;
}

static Item pop(Item* h, int* len) {
    Item top = h[0], last = h[--(*len)];
    int i = 0;
    while (2 * i + 1 < *len) {
        int k = 2 * i + 1;
        if (k + 1 < *len && smaller(h[k + 1], h[k])) k++;
        if (!smaller(h[k], last)) break;
        h[i] = h[k];
        i = k;
    }
    h[i] = last;
    return top;
}

/* roads[3*i..] are u, v, c. Writes the villages into order, their number into count, returns the total cost. */
long long crew_order(int n, int m, int s, const int* roads, int* order, int* count) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* link = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    int* cost = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < 2 * m; i++) {
        const int* r = roads + 3 * (i / 2);
        int from = r[i % 2];
        to[i] = r[1 - i % 2];
        cost[i] = r[2];
        link[i] = head[from];
        head[from] = i;
    }
    char* reached = (char*)calloc(n + 1, 1);
    Item* heap = (Item*)malloc((2 * m + 2) * sizeof(Item));
    int len = 0;
    Item first = {0, s};
    push(heap, &len, first);
    long long total = 0;
    *count = 0;
    while (len > 0) {
        Item top = pop(heap, &len);
        int v = top.village;
        if (reached[v]) continue;
        reached[v] = 1;
        order[(*count)++] = v;
        total += top.cost;
        for (int e = head[v]; e >= 0; e = link[e]) {
            if (!reached[to[e]]) {
                Item next = {cost[e], to[e]};
                push(heap, &len, next);
            }
        }
    }
    free(head);
    free(link);
    free(to);
    free(cost);
    free(reached);
    free(heap);
    return total;
}

int main(void) {
    int n, m, s;
    if (scanf("%d %d %d", &n, &m, &s) != 3) return 0;
    int* roads = (int*)malloc((3 * m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &roads[i]);
    int* order = (int*)malloc((n + 1) * sizeof(int));
    int count;
    long long total = crew_order(n, m, s, roads, order, &count);
    printf("%d %lld\n", count, total);
    for (int i = 0; i < count; i++) printf(i ? " %d" : "%d", order[i]);
    printf("\n");
    free(roads);
    free(order);
    return 0;
}
