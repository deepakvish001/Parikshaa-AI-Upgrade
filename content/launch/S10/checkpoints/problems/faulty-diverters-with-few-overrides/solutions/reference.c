#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long value;
    int state;
} Item;

static void push(Item* heap, int* size, long long value, int state) {
    int i = (*size)++;
    while (i > 0 && heap[(i - 1) / 2].value > value) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i].value = value;
    heap[i].state = state;
}

static Item pop(Item* heap, int* size) {
    Item first = heap[0], last = heap[--(*size)];
    int i = 0;
    while (2 * i + 1 < *size) {
        int c = 2 * i + 1;
        if (c + 1 < *size && heap[c + 1].value < heap[c].value) c++;
        if (heap[c].value >= last.value) break;
        heap[i] = heap[c];
        i = c;
    }
    if (*size > 0) heap[i] = last;
    return first;
}
/* faulty[0] is junction 1; belts holds u v w for each of the m belts. Return T or -1. */
long long guaranteed_time(int n, int k, const char* faulty, int m, const int* belts) {
    int wide = k + 1;
    int states = (n + 1) * wide;
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* from = (int*)malloc((m + 1) * sizeof(int));
    int* cost = (int*)malloc((m + 1) * sizeof(int));
    int* out = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        start[belts[3 * i + 1]]++;
        out[belts[3 * i]]++;
    }
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    for (int i = 0; i < m; i++) {
        int at = --start[belts[3 * i + 1]];
        from[at] = belts[3 * i];
        cost[at] = belts[3 * i + 2];
    }
    long long* best = (long long*)malloc(states * sizeof(long long));
    long long* worst = (long long*)calloc(states, sizeof(long long));
    int* seen = (int*)calloc(states, sizeof(int));
    Item* heap = (Item*)malloc(((size_t)2 * m * wide + 2 * wide + 1) * sizeof(Item));
    int size = 0;
    for (int s = 0; s < states; s++) best[s] = 0x7fffffffffffffffLL;
    for (int j = 0; j < wide; j++) {
        best[n * wide + j] = 0;
        push(heap, &size, 0, n * wide + j);
    }
    int goal = wide + k;
    long long answer = -1;
    while (size > 0) {
        Item top = pop(heap, &size);
        long long d = top.value;
        if (d > best[top.state]) continue;
        if (top.state == goal) {
            answer = d;
            break;
        }
        int v = top.state / wide, j = top.state % wide;
        for (int e = start[v]; e < start[v + 1]; e++) {
            int u = from[e];
            if (u == n) continue;
            int here = u * wide + j;
            long long through = d + cost[e];
            if (faulty[u - 1] == '0') {
                if (through < best[here]) {
                    best[here] = through;
                    push(heap, &size, through, here);
                }
                continue;
            }
            if (j < k && through < best[here + 1]) {
                best[here + 1] = through;
                push(heap, &size, through, here + 1);
            }
            seen[here]++;
            if (through > worst[here]) worst[here] = through;
            if (seen[here] == out[u] && worst[here] < best[here]) {
                best[here] = worst[here];
                push(heap, &size, worst[here], here);
            }
        }
    }
    free(start);
    free(from);
    free(cost);
    free(out);
    free(best);
    free(worst);
    free(seen);
    free(heap);
    return answer;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    char* faulty = (char*)malloc(n + 1);
    if (scanf("%s", faulty) != 1) return 0;
    int* belts = (int*)malloc((3 * (size_t)m + 1) * sizeof(int));
    for (int i = 0; i < 3 * m; i++) scanf("%d", &belts[i]);
    printf("%lld\n", guaranteed_time(n, k, faulty, m, belts));
    free(faulty);
    free(belts);
    return 0;
}
