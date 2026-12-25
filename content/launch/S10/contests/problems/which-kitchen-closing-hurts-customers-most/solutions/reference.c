#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time;
    int v, source;
} Item;

static void push_item(Item* heap, int* size, long long time, int v, int source) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].time > time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].time = time;
    heap[i].v = v;
    heap[i].source = source;
}

static Item pop_item(Item* heap, int* size) {
    Item top = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1].time < heap[c].time) c++;
        if (heap[c].time >= last.time) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}
/* customers[0] belongs to junction 1; road i goes u[i] -> v[i] in w[i]. Returns the kitchen. */
int worst_closure(int n, int m, int k, const int* customers, const int* kitchens, const int* u, const int* v,
                  const int* w, long long* best_stranded, long long* best_extra) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[u[i]];
        head[u[i]] = i;
    }
    long long* t1 = (long long*)calloc(n + 1, sizeof(long long));
    long long* t2 = (long long*)calloc(n + 1, sizeof(long long));
    int* s1 = (int*)calloc(n + 1, sizeof(int));
    int* s2 = (int*)calloc(n + 1, sizeof(int));
    Item* heap = (Item*)malloc((2 * m + k + 1) * sizeof(Item));
    int size = 0;
    for (int i = 0; i < k; i++) push_item(heap, &size, 0, kitchens[i], kitchens[i]);
    while (size > 0) {
        Item top = pop_item(heap, &size);
        int at = top.v;
        if (!s1[at]) {
            s1[at] = top.source;
            t1[at] = top.time;
        } else if (!s2[at] && s1[at] != top.source) {
            s2[at] = top.source;
            t2[at] = top.time;
        } else {
            continue;
        }
        for (int e = head[at]; e >= 0; e = next[e])
            if (!s2[v[e]]) push_item(heap, &size, top.time + w[e], v[e], top.source);
    }
    long long* stranded = (long long*)calloc(n + 1, sizeof(long long));
    long long* extra = (long long*)calloc(n + 1, sizeof(long long));
    for (int x = 1; x <= n; x++) {
        if (!s1[x]) continue;
        long long people = customers[x - 1];
        if (!s2[x]) stranded[s1[x]] += people;
        else extra[s1[x]] += people * (t2[x] - t1[x]);
    }
    int best = 0;
    for (int i = 0; i < k; i++) {
        int x = kitchens[i];
        if (!best || stranded[x] > stranded[best] ||
            (stranded[x] == stranded[best] && (extra[x] > extra[best] || (extra[x] == extra[best] && x < best))))
            best = x;
    }
    *best_stranded = stranded[best];
    *best_extra = extra[best];
    free(head);
    free(next);
    free(t1);
    free(t2);
    free(s1);
    free(s2);
    free(heap);
    free(stranded);
    free(extra);
    return best;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int* customers = (int*)malloc(n * sizeof(int));
    int* kitchens = (int*)malloc(k * sizeof(int));
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &customers[i]);
    for (int i = 0; i < k; i++) scanf("%d", &kitchens[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    long long stranded, extra;
    int best = worst_closure(n, m, k, customers, kitchens, u, v, w, &stranded, &extra);
    printf("%d %lld %lld\n", best, stranded, extra);
    free(customers);
    free(kitchens);
    free(u);
    free(v);
    free(w);
    return 0;
}
