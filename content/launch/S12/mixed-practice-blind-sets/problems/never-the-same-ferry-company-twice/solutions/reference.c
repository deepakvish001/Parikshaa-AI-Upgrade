#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time;
    int island, company;
} Arrival;

static void push_arrival(Arrival* heap, int* size, Arrival item) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].time > item.time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = item;
}

static Arrival pop_arrival(Arrival* heap, int* size) {
    Arrival top = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int child = 2 * i + 1;
        if (child + 1 < *size && heap[child + 1].time < heap[child].time) child++;
        if (heap[child].time >= last.time) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = last;
    return top;
}

/* route j is u[j] v[j] c[j] w[j]. Writes the times for islands 2..n into out[0..n-2]. */
void quickest(int n, int m, const int* u, const int* v, const int* c, const int* w, long long* out) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc((2 * m + 1) * sizeof(int));
    int* edge = (int*)malloc((2 * m + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int j = 0; j < m; j++) {
        next[2 * j] = head[u[j]]; head[u[j]] = 2 * j; edge[2 * j] = v[j];
        next[2 * j + 1] = head[v[j]]; head[v[j]] = 2 * j + 1; edge[2 * j + 1] = u[j];
    }
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i <= n; i++) { best[i] = -1; first[i] = -1; }
    Arrival* heap = (Arrival*)malloc((4 * m + 2) * sizeof(Arrival));
    int size = 0;
    push_arrival(heap, &size, (Arrival){0, 1, 0});
    while (size > 0) {
        Arrival now = pop_arrival(heap, &size);
        int x = now.island, company = now.company;
        if (used[x] == 2 || first[x] == company) continue;
        if (used[x] == 0) {
            first[x] = company;
            best[x] = now.time;
        }
        used[x] += x > 1 ? 1 : 2;
        for (int k = head[x]; k >= 0; k = next[k]) {
            int y = edge[k], e = c[k / 2];
            if (e != company && used[y] < 2 && first[y] != e) push_arrival(heap, &size, (Arrival){now.time + w[k / 2], y, e});
        }
    }
    for (int i = 2; i <= n; i++) out[i - 2] = best[i];
    free(head); free(next); free(edge); free(best); free(first); free(used); free(heap);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* c = (int*)malloc((m + 1) * sizeof(int));
    int* w = (int*)malloc((m + 1) * sizeof(int));
    for (int j = 0; j < m; j++) scanf("%d %d %d %d", &u[j], &v[j], &c[j], &w[j]);
    long long* out = (long long*)malloc(n * sizeof(long long));
    quickest(n, m, u, v, c, w, out);
    for (int i = 0; i + 1 < n; i++) printf("%lld ", out[i]);
    printf("\n");
    free(u); free(v); free(c); free(w); free(out);
    return 0;
}
