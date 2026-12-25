#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long end;
    int dock;
} Item;

static int before(Item x, Item y) {
    return x.end < y.end || (x.end == y.end && x.dock < y.dock);
}

static void heap_push(Item* h, int* n, Item v) {
    int i = (*n)++;
    while (i > 0 && before(v, h[(i - 1) / 2])) {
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
        if (c + 1 < *n && before(h[c + 1], h[c])) c++;
        if (!before(h[c], last)) break;
        h[i] = h[c];
        i = c;
    }
    h[i] = last;
    return top;
}

/* a[i] and d[i] describe ship i. Returns the ships that leave and writes the busiest dock. */
int port_report(int n, int k, int w, const int* a, const int* d, int* busiest) {
    Item* freeh = (Item*)malloc(k * sizeof(Item));
    Item* busy = (Item*)malloc(k * sizeof(Item));
    int* served = (int*)calloc(k + 1, sizeof(int));
    int nf = 0, nb = 0, left = 0;
    for (int i = 1; i <= k; i++) {
        Item v = {0, i};
        heap_push(freeh, &nf, v);
    }
    for (int s = 0; s < n; s++) {
        while (nb > 0 && busy[0].end <= a[s]) {
            Item v = {0, heap_pop(busy, &nb).dock};
            heap_push(freeh, &nf, v);
        }
        Item next;
        if (nf > 0) {
            next.dock = heap_pop(freeh, &nf).dock;
            next.end = (long long)a[s] + d[s];
        } else {
            if (busy[0].end - a[s] > w) {
                left++;
                continue;
            }
            next = heap_pop(busy, &nb);
            next.end += d[s];
        }
        heap_push(busy, &nb, next);
        served[next.dock]++;
    }
    *busiest = 1;
    for (int i = 2; i <= k; i++)
        if (served[i] > served[*busiest]) *busiest = i;
    free(freeh);
    free(busy);
    free(served);
    return left;
}

int main(void) {
    int n, k, w;
    if (scanf("%d %d %d", &n, &k, &w) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    int* d = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d", &a[i], &d[i]);
    int busiest;
    int left = port_report(n, k, w, a, d, &busiest);
    printf("%d %d\n", left, busiest);
    return 0;
}
