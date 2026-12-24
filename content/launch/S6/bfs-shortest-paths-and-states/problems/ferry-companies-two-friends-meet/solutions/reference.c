#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void search(int total, int start, const int* head, const int* nxt, const int* to, int* d) {
    int* queue = (int*)malloc(total * sizeof(int));
    for (int i = 0; i < total; i++) d[i] = -1;
    d[start] = 0;
    queue[0] = start;
    int tail = 1;
    for (int h = 0; h < tail; h++) {
        int u = queue[h];
        for (int e = head[u]; e >= 0; e = nxt[e])
            if (d[to[e]] < 0) {
                d[to[e]] = d[u] + 1;
                queue[tail++] = to[e];
            }
    }
    free(queue);
}

/* Company i has sizes p[i], q[i]; flat holds its pick-ups and then its drops, company after company.
   Writes the island and returns the rides, or returns -1 if the friends cannot meet. */
int meet_point(int n, int m, const int* p, const int* q, const int* flat, int s, int t, int* island) {
    int total = n + 1 + m, length = 0;
    for (int i = 0; i < m; i++) length += p[i] + q[i];
    int* head = (int*)malloc(total * sizeof(int));
    int* nxt = (int*)malloc((length + 1) * sizeof(int));
    int* to = (int*)malloc((length + 1) * sizeof(int));
    int* a = (int*)malloc(total * sizeof(int));
    int* b = (int*)malloc(total * sizeof(int));
    for (int i = 0; i < total; i++) head[i] = -1;
    int at = 0, edge = 0;
    for (int i = 0; i < m; i++) {
        int node = n + 1 + i;
        for (int j = 0; j < p[i]; j++) {
            int u = flat[at++];
            to[edge] = node; nxt[edge] = head[u]; head[u] = edge++;
        }
        for (int j = 0; j < q[i]; j++) {
            to[edge] = flat[at++]; nxt[edge] = head[node]; head[node] = edge++;
        }
    }
    search(total, s, head, nxt, to, a);
    search(total, t, head, nxt, to, b);
    int best = -1;
    *island = 0;
    for (int v = 1; v <= n; v++)
        if (a[v] >= 0 && b[v] >= 0) {
            int worst = (a[v] > b[v] ? a[v] : b[v]) / 2;
            if (best < 0 || worst < best) {
                best = worst;
                *island = v;
            }
        }
    free(head); free(nxt); free(to); free(a); free(b);
    return best;
}

int main(void) {
    int n, m, s, t;
    if (scanf("%d %d %d %d", &n, &m, &s, &t) != 4) return 0;
    int* p = (int*)malloc((m + 1) * sizeof(int));
    int* q = (int*)malloc((m + 1) * sizeof(int));
    int* flat = (int*)malloc(60005 * sizeof(int));
    int at = 0;
    for (int i = 0; i < m; i++) {
        scanf("%d %d", &p[i], &q[i]);
        for (int j = 0; j < p[i] + q[i]; j++) scanf("%d", &flat[at++]);
    }
    int island;
    int rides = meet_point(n, m, p, q, flat, s, t, &island);
    if (rides < 0) printf("-1\n");
    else printf("%d %d\n", rides, island);
    free(p); free(q); free(flat);
    return 0;
}
