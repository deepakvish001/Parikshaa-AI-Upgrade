#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long water;
    int id;
} Item;

static int before(Item a, Item b) {
    return a.water > b.water || (a.water == b.water && a.id < b.id);
}

static void push(Item* h, int* n, Item x) {
    int i = (*n)++;
    while (i > 0 && before(x, h[(i - 1) / 2])) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = x;
}

static Item pop(Item* h, int* n) {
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
/* Writes the tanker that serves request i into served[i], or 0. */
void serve_requests(long long r, int T, int m, const long long* cap, int n, const long long* asks, int* served) {
    Item* heap = (Item*)malloc((m + 1) * sizeof(Item));
    int* away_id = (int*)malloc((n + 1) * sizeof(int));
    int* away_at = (int*)malloc((n + 1) * sizeof(int));
    int size = 0, head = 0, tail = 0;
    for (int j = 0; j < m; j++) {
        Item x = {cap[j], j + 1};
        push(heap, &size, x);
    }
    for (int i = 0; i < n; i++) {
        while (head < tail && away_at[head] <= i) {
            Item x = {cap[away_id[head] - 1], away_id[head]};
            head++;
            push(heap, &size, x);
        }
        if (size == 0 || heap[0].water < asks[i]) {
            served[i] = 0;
            continue;
        }
        Item top = pop(heap, &size);
        top.water -= asks[i];
        served[i] = top.id;
        if (top.water < r) {
            away_id[tail] = top.id;
            away_at[tail] = i + T + 1;
            tail++;
        } else {
            push(heap, &size, top);
        }
    }
    free(heap);
    free(away_id);
    free(away_at);
}

int main(void) {
    int m, n, T;
    long long r;
    if (scanf("%d %d %lld %d", &m, &n, &r, &T) != 4) return 0;
    long long* cap = (long long*)malloc(m * sizeof(long long));
    long long* asks = (long long*)malloc(n * sizeof(long long));
    int* served = (int*)calloc(n, sizeof(int));
    for (int j = 0; j < m; j++) scanf("%lld", &cap[j]);
    for (int i = 0; i < n; i++) scanf("%lld", &asks[i]);
    serve_requests(r, T, m, cap, n, asks, served);
    for (int i = 0; i < n; i++) printf("%d%c", served[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
