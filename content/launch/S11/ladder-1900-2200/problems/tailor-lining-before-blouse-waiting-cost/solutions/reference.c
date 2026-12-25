#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { double ratio; int v; long long size; } Entry;
static void push(Entry* h, int* count, Entry e) {
    int i = (*count)++;
    while (i > 0 && h[(i - 1) / 2].ratio < e.ratio) {
        h[i] = h[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    h[i] = e;
}
static Entry pop(Entry* h, int* count) {
    Entry top = h[0], e = h[--(*count)];
    int i = 0;
    while (2 * i + 1 < *count) {
        int k = 2 * i + 1;
        if (k + 1 < *count && h[k + 1].ratio > h[k].ratio) k++;
        if (h[k].ratio <= e.ratio) break;
        h[i] = h[k];
        i = k;
    }
    h[i] = e;
    return top;
}
static int find_head(int* head, int x) {
    while (head[x] != x) {
        head[x] = head[head[x]];
        x = head[x];
    }
    return x;
}
long long min_waiting(int n, const int* t, const int* w, const int* p) {
    long long* T = (long long*)calloc(n + 1, sizeof(long long));
    long long* W = (long long*)calloc(n + 1, sizeof(long long));
    int* head = (int*)calloc(n + 1, sizeof(int));
    Entry* heap = (Entry*)malloc((2 * n + 2) * sizeof(Entry));
    int count = 0;
    long long loss = 0;
    for (int i = 1; i <= n; i++) {
        head[i] = i;
        T[i] = t[i - 1];
        W[i] = w[i - 1];
        loss += T[i] * W[i];
        Entry e = {(double)W[i] / T[i], i, T[i]};
        push(heap, &count, e);
    }
    while (count) {
        Entry top = pop(heap, &count);
        int v = top.v;
        if (find_head(head, v) != v || T[v] != top.size) continue;
        int u = find_head(head, p[v - 1]);
        loss += T[u] * W[v];
        head[v] = u;
        T[u] += T[v];
        W[u] += W[v];
        if (u) {
            Entry e = {(double)W[u] / T[u], u, T[u]};
            push(heap, &count, e);
        }
    }
    free(T); free(W); free(head); free(heap);
    return loss;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* t = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    int* p = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d %d %d", &t[i], &w[i], &p[i]);
    printf("%lld\n", min_waiting(n, t, w, p));
    free(t); free(w); free(p);
    return 0;
}
