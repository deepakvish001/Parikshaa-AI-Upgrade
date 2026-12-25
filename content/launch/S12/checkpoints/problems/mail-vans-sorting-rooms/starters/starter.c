#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long t; int node; } Item;

static long long rs[20005], ro[20005], rc[20005], dist[60010], legs[40005], first_[40005], gap_[40005], runs_[40005];
static int stops[40005], head[20005], nxt[40005], heap_size;
static Item heap_[400000];

static void push(long long t, int node) {
    int i = heap_size++;
    while (i > 0 && heap_[(i - 1) / 2].t > t) {
        heap_[i] = heap_[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_[i].t = t;
    heap_[i].node = node;
}

static Item pop(void) {
    Item top = heap_[0], last = heap_[--heap_size];
    int i = 0;
    while (2 * i + 1 < heap_size) {
        int c = 2 * i + 1;
        if (c + 1 < heap_size && heap_[c + 1].t < heap_[c].t) c++;
        if (heap_[c].t >= last.t) break;
        heap_[i] = heap_[c];
        i = c;
    }
    heap_[i] = last;
    return top;
}

static void relax(int node, long long t) {
    if (dist[node] < 0 || t < dist[node]) {
        dist[node] = t;
        push(t, node);
    }
}

static long long finish(int v, long long t) {
    long long s = rs[v], o = ro[v], width = rc[v] - o;
    if (s == 0) return t;
    long long in_day = t % 1440 - o;
    if (in_day < 0) in_day = 0;
    if (in_day > width) in_day = width;
    long long target = t / 1440 * width + in_day + s;
    long long days = (target - 1) / width;
    return days * 1440 + o + target - days * width;
}

/* The rooms and the flattened van stops are in the global arrays. Returns the minute or -1. */
long long earliest_arrival(int n, int total, int start, int goal, long long begin) {
    /* TODO: your code here */
    return -1;
}

int main(void) {
    /* read the input, solve, print */
    return 0;
}
