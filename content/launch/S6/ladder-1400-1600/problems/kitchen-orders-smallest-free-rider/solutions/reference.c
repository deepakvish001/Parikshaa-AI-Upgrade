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
/* Writes the rider of order i into riders[i]. */
void assign_riders(int k, int n, const long long* t, const long long* d, int* riders) {
    Item* idle = (Item*)malloc((k + 1) * sizeof(Item));
    Item* busy = (Item*)malloc((k + 1) * sizeof(Item));
    int idle_n = 0, busy_n = 0;
    for (int r = 1; r <= k; r++) push(idle, &idle_n, r, r);
    long long clock = 0;
    for (int i = 0; i < n; i++) {
        if (t[i] > clock) clock = t[i];
        if (idle_n == 0 && busy[0].key > clock) clock = busy[0].key;
        while (busy_n > 0 && busy[0].key <= clock) {
            int id = pop(busy, &busy_n).id;
            push(idle, &idle_n, id, id);
        }
        int rider = pop(idle, &idle_n).id;
        push(busy, &busy_n, clock + d[i], rider);
        riders[i] = rider;
    }
    free(idle);
    free(busy);
}

int main(void) {
    int k, n;
    if (scanf("%d %d", &k, &n) != 2) return 0;
    long long* t = (long long*)malloc(n * sizeof(long long));
    long long* d = (long long*)malloc(n * sizeof(long long));
    int* riders = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &t[i], &d[i]);
    assign_riders(k, n, t, d, riders);
    for (int i = 0; i < n; i++) printf("%d%c", riders[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
