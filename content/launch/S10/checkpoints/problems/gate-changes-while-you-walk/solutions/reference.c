#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Walkway i joins u[i] and v[i]. From minute start[i] the flight boards at gate[i]. */
int earliest_boarding(int n, int m, const int* u, const int* v, int s, int E, int k, const int* start, const int* gate) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * m * sizeof(int));
    int* to = (int*)malloc(2 * m * sizeof(int));
    int* dist = (int*)malloc((2 * n + 2) * sizeof(int));
    int* order = (int*)malloc((2 * n + 2) * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    for (int i = 0; i < m; i++) {
        to[2 * i] = v[i];
        next[2 * i] = head[u[i]];
        head[u[i]] = 2 * i;
        to[2 * i + 1] = u[i];
        next[2 * i + 1] = head[v[i]];
        head[v[i]] = 2 * i + 1;
    }
    for (int i = 0; i < 2 * n + 2; i++) dist[i] = -1;
    dist[2 * s] = 0;
    order[0] = 2 * s;
    int size = 1;
    for (int at = 0; at < size; at++) {
        int x = order[at] >> 1;
        int d = dist[order[at]] + 1;
        for (int e = head[x]; e >= 0; e = next[e]) {
            int nxt = 2 * to[e] + (d & 1);
            if (dist[nxt] < 0) {
                dist[nxt] = d;
                order[size++] = nxt;
            }
        }
    }
    int answer = -1;
    for (int i = 0; i < k && answer < 0; i++) {
        int last = E;
        if (i < k - 1 && start[i + 1] - 1 < E) last = start[i + 1] - 1;
        for (int p = 0; p < 2; p++) {
            int d = dist[2 * gate[i] + p];
            if (d < 0) continue;
            int t = d > start[i] ? d : start[i];
            if (t % 2 != p) t++;
            if (t <= last && (answer < 0 || t < answer)) answer = t;
        }
    }
    free(head);
    free(next);
    free(to);
    free(dist);
    free(order);
    return answer;
}

int main(void) {
    int n, m, k, s, E;
    if (scanf("%d %d %d %d %d", &n, &m, &k, &s, &E) != 5) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    int* start = (int*)malloc(k * sizeof(int));
    int* gate = (int*)malloc(k * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < k; i++) scanf("%d %d", &start[i], &gate[i]);
    printf("%d\n", earliest_boarding(n, m, u, v, s, E, k, start, gate));
    free(u);
    free(v);
    free(start);
    free(gate);
    return 0;
}
