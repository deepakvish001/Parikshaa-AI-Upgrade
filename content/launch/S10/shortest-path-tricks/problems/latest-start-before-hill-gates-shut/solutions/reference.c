#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { long long key; int v; } Item;
static Item heap_data[200000];
static int heap_len = 0;

static void heap_push(long long key, int v) {
    int i = heap_len++;
    while (i > 0 && heap_data[(i - 1) / 2].key < key) {
        heap_data[i] = heap_data[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap_data[i].key = key;
    heap_data[i].v = v;
}

static Item heap_pop(void) {
    Item top = heap_data[0], last = heap_data[--heap_len];
    int i = 0;
    while (2 * i + 1 < heap_len) {
        int c = 2 * i + 1;
        if (c + 1 < heap_len && heap_data[c + 1].key > heap_data[c].key) c++;
        if (heap_data[c].key <= last.key) break;
        heap_data[i] = heap_data[c];
        i = c;
    }
    heap_data[i] = last;
    return top;
}

/* road i is road[5*i .. 5*i+4] = u, v, len, open, close. Returns the latest start minute, or -1. */
long long latest_start(int n, long long deadline, int m, const long long* road) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next_edge = (int*)malloc((2 * m + 1) * sizeof(int));
    int* to = (int*)malloc((2 * m + 1) * sizeof(int));
    long long* late = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) { head[i] = -1; late[i] = -1; }
    for (int e = 0; e < 2 * m; e++) {
        int from = (int)road[5 * (e / 2) + (e % 2)];
        to[e] = (int)road[5 * (e / 2) + 1 - (e % 2)];
        next_edge[e] = head[from];
        head[from] = e;
    }
    late[n] = deadline;
    heap_push(deadline, n);
    while (heap_len > 0) {
        Item top = heap_pop();
        int v = top.v;
        if (top.key < late[v]) continue;
        for (int e = head[v]; e >= 0; e = next_edge[e]) {
            const long long* r = road + 5 * (e / 2);
            long long leave = (r[4] < late[v] ? r[4] : late[v]) - r[2];
            if (leave >= r[3] && leave > late[to[e]]) {
                late[to[e]] = leave;
                heap_push(leave, to[e]);
            }
        }
    }
    long long answer = late[1];
    free(head); free(next_edge); free(to); free(late);
    return answer;
}

int main(void) {
    int n, m;
    long long deadline;
    if (scanf("%d %d %lld", &n, &m, &deadline) != 3) return 0;
    long long* road = (long long*)malloc((5 * m + 1) * sizeof(long long));
    for (int i = 0; i < 5 * m; i++) scanf("%lld", &road[i]);
    printf("%lld\n", latest_start(n, deadline, m, road));
    free(road);
    return 0;
}
