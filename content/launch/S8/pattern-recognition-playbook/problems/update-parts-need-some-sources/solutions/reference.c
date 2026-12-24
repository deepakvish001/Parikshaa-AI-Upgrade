#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long time; int part; } Item;
static Item heap[30001];
static int used = 0;
static void push(long long time, int part) {
    int i = used++;
    while (i > 0 && heap[(i - 1) / 2].time > time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].time = time;
    heap[i].part = part;
}
static Item pop(void) {
    Item top = heap[0], last = heap[--used];
    int i = 0;
    while (2 * i + 1 < used) {
        int c = 2 * i + 1;
        if (c + 1 < used && heap[c + 1].time < heap[c].time) c++;
        if (heap[c].time >= last.time) break;
        heap[i] = heap[c];
        i = c;
    }
    heap[i] = last;
    return top;
}

/* The sources of part i are src[start[i]] .. src[start[i + 1] - 1], numbered from 1. */
long long finish_time(int n, const int* t, const int* k, const int* start, const int* src) {
    static int head[30000], next[60000], who[60000], need[30000];
    int edges = 0;
    for (int i = 0; i < n; i++) head[i] = -1;
    for (int i = 0; i < n; i++)
        for (int e = start[i]; e < start[i + 1]; e++) {
            who[edges] = i;
            next[edges] = head[src[e] - 1];
            head[src[e] - 1] = edges++;
        }
    for (int i = 0; i < n; i++) {
        need[i] = k[i];
        if (need[i] == 0) push(t[i], i);
    }
    int finished = 0;
    long long last = 0;
    while (used > 0) {
        Item top = pop();
        finished++;
        last = top.time;
        for (int e = head[top.part]; e >= 0; e = next[e])
            if (--need[who[e]] == 0) push(top.time + t[who[e]], who[e]);
    }
    return finished == n ? last : -1;
}

int main(void) {
    static int t[30000], k[30000], start[30001], src[60000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) {
        int m;
        scanf("%d %d %d", &t[i], &k[i], &m);
        start[i + 1] = start[i] + m;
        for (int e = start[i]; e < start[i + 1]; e++) scanf("%d", &src[e]);
    }
    printf("%lld\n", finish_time(n, t, k, start, src));
    return 0;
}
