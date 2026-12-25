#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t; int slide, x; } Item;
static Item heap_data[100000];
static int heap_len = 0;
static int skip[20003];

static void heap_push(long long t, int slide, int x) {
    int i = heap_len++;
    while (i > 0 && heap_data[(i - 1) / 2].t > t) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].t = t;
    heap_data[i].slide = slide;
    heap_data[i].x = x;
}

static Item heap_pop(void) {
    Item top = heap_data[0], last = heap_data[--heap_len];
    int i = 0;
    while (2 * i + 1 < heap_len) {
        int c = 2 * i + 1;
        if (c + 1 < heap_len && heap_data[c + 1].t < heap_data[c].t) c++;
        if (heap_data[c].t >= last.t) break;
        heap_data[i] = heap_data[c];
        i = c;
    }
    heap_data[i] = last;
    return top;
}

static int find_open(int x) {
    while (skip[x] != x) {
        skip[x] = skip[skip[x]];
        x = skip[x];
    }
    return x;
}

/* walk, cost, low, high are 1-indexed. Writes the time of station i into arrive[i]. */
void arrival_times(int n, const int* walk, const int* cost, const int* low, const int* high, long long* arrive) {
    for (int i = 0; i < n + 2; i++) skip[i] = i;
    for (int i = 0; i <= n; i++) arrive[i] = -1;
    heap_push(0, 0, 1);
    while (heap_len > 0) {
        Item top = heap_pop();
        if (!top.slide && arrive[top.x] >= 0) continue;
        int j = top.slide ? find_open(low[top.x]) : top.x;
        int last = top.slide ? high[top.x] : top.x;
        while (j <= last) {
            arrive[j] = top.t;
            skip[j] = j + 1;
            if (j < n && walk[j] >= 0 && arrive[j + 1] < 0) heap_push(top.t + walk[j], 0, j + 1);
            if (j > 1 && walk[j - 1] >= 0 && arrive[j - 1] < 0) heap_push(top.t + walk[j - 1], 0, j - 1);
            heap_push(top.t + cost[j], 1, j);
            j = find_open(j + 1);
        }
    }
}

int main(void) {
    static int walk[20001], cost[20001], low[20001], high[20001];
    static long long arrive[20001];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 1; i <= n; i++) scanf("%d %d %d %d", &walk[i], &cost[i], &low[i], &high[i]);
    arrival_times(n, walk, cost, low, high, arrive);
    for (int i = 1; i <= n; i++) printf("%lld%c", arrive[i], i < n ? ' ' : '\n');
    return 0;
}
