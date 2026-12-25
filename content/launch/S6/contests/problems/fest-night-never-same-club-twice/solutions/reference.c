#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    long long time;
    int at, club;
} Step;

static void push(Step* heap, int* used, Step s) {
    int i = (*used)++;
    while (i > 0 && heap[(i - 1) / 2].time > s.time) {
        heap[i] = heap[(i - 1) / 2];
        i = (i - 1) / 2;
    }
    heap[i] = s;
}

static Step pop(Step* heap, int* used) {
    Step top = heap[0], s = heap[--(*used)];
    int i = 0;
    while (2 * i + 1 < *used) {
        int child = 2 * i + 1;
        if (child + 1 < *used && heap[child + 1].time < heap[child].time) child++;
        if (heap[child].time >= s.time) break;
        heap[i] = heap[child];
        i = child;
    }
    heap[i] = s;
    return top;
}

/* Lane i joins u[i] and v[i], takes w[i] minutes and belongs to club c[i]. Returns the minutes or -1. */
long long quickest_walk(int n, int m, const int* u, const int* v, const int* w, const int* c) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int e = 0; e < 2 * m; e++) {
        int from = e % 2 == 0 ? u[e / 2] : v[e / 2];
        next[e] = head[from];
        head[from] = e;
    }
    int* arrivals = (int*)calloc(n + 1, sizeof(int));
    int* came_by = (int*)calloc(n + 1, sizeof(int));
    Step* heap = (Step*)malloc((4 * m + 1) * sizeof(Step));
    int used = 0;
    long long answer = -1;
    Step first = {0, 1, 0};
    push(heap, &used, first);
    while (used > 0) {
        Step s = pop(heap, &used);
        if (arrivals[s.at] == 2 || (arrivals[s.at] == 1 && came_by[s.at] == s.club)) continue;
        arrivals[s.at]++;
        came_by[s.at] = s.club;
        if (s.at == n) {
            answer = s.time;
            break;
        }
        for (int e = head[s.at]; e >= 0; e = next[e]) {
            int to = e % 2 == 0 ? v[e / 2] : u[e / 2];
            if (c[e / 2] != s.club && arrivals[to] < 2) {
                Step later = {s.time + w[e / 2], to, c[e / 2]};
                push(heap, &used, later);
            }
        }
    }
    free(head);
    free(next);
    free(arrivals);
    free(came_by);
    free(heap);
    return answer;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* w = (int*)malloc(m * sizeof(int));
    int* c = (int*)malloc(m * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d %d", &u[i], &v[i], &w[i], &c[i]);
    printf("%lld\n", quickest_walk(n, m, u, v, w, c));
    free(u);
    free(v);
    free(w);
    free(c);
    return 0;
}
