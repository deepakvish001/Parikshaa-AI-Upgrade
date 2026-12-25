#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int node; } Item;

/* road i joins a[i] and b[i]. Writes the n values into need. */
void least_charge(int n, int m, long long capacity, const int* height, const int* a, const int* b, const int* len, long long* need) {
    int* head = malloc(n * sizeof(int));
    int* nxt = malloc((2 * m + 1) * sizeof(int));
    int* to = malloc((2 * m + 1) * sizeof(int));
    int* cost = malloc((2 * m + 1) * sizeof(int));
    Item* heap = malloc((2 * m + 2) * sizeof(Item));
    long long none = capacity + 1;
    int edges = 0, size = 0;
    for (int i = 0; i < n; i++) head[i] = -1, need[i] = none;
    for (int i = 0; i < m; i++) {
        to[edges] = b[i] - 1; cost[edges] = len[i]; nxt[edges] = head[a[i] - 1]; head[a[i] - 1] = edges++;
        to[edges] = a[i] - 1; cost[edges] = len[i]; nxt[edges] = head[b[i] - 1]; head[b[i] - 1] = edges++;
    }
    need[n - 1] = 0;
    heap[size++] = (Item){height[n - 1], n - 1};
    while (size) {
        Item top = heap[0], last = heap[--size];
        int i = 0;
        while (2 * i + 1 < size) {
            int c = 2 * i + 1;
            if (c + 1 < size && heap[c + 1].key < heap[c].key) c++;
            if (heap[c].key >= last.key) break;
            heap[i] = heap[c];
            i = c;
        }
        heap[i] = last;
        int v = top.node;
        if (top.key != need[v] + height[v]) continue;
        for (int e = head[v]; e >= 0; e = nxt[e]) {
            int u = to[e];
            long long value = (long long)cost[e] + height[v] - height[u] + need[v];
            if (value < 0) value = 0;
            if (value < need[u]) {
                need[u] = value;
                Item x = {value + height[u], u};
                int j = size++;
                while (j && x.key < heap[(j - 1) / 2].key) {
                    heap[j] = heap[(j - 1) / 2];
                    j = (j - 1) / 2;
                }
                heap[j] = x;
            }
        }
    }
    for (int i = 0; i < n; i++)
        if (need[i] == none) need[i] = -1;
}

int main(void) {
    int n, m;
    long long capacity;
    if (scanf("%d %d %lld", &n, &m, &capacity) != 3) return 0;
    int* height = malloc(n * sizeof(int));
    int* a = malloc((m + 1) * sizeof(int));
    int* b = malloc((m + 1) * sizeof(int));
    int* len = malloc((m + 1) * sizeof(int));
    long long* need = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%d", &height[i]);
    for (int i = 0; i < m; i++) scanf("%d %d %d", &a[i], &b[i], &len[i]);
    least_charge(n, m, capacity, height, a, b, len, need);
    for (int i = 0; i < n; i++) printf("%lld%c", need[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
