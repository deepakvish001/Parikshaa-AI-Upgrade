#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Path i joins u[i] and v[i]. Fill answer[0..n-1] with the stopping camps for start 1..n. */
void stop_camps(int n, const int* u, const int* v, int* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    int* below = calloc(n + 1, sizeof(int));
    int* first = calloc(n + 1, sizeof(int));
    int* second = calloc(n + 1, sizeof(int));
    int* known = calloc(2 * n + 2, sizeof(int));
    int* trail = malloc((2 * n + 2) * sizeof(int));
    int m = 0;
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int i = 0; i < n - 1; i++) {
        to[m] = v[i];
        next[m] = head[u[i]];
        head[u[i]] = m++;
        to[m] = u[i];
        next[m] = head[v[i]];
        head[v[i]] = m++;
    }
    order[0] = 1;
    int got = 1;
    for (int i = 0; i < n; i++) {
        int x = order[i];
        below[x] = 1;
        for (int e = head[x]; e >= 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[got++] = to[e];
            }
    }
    for (int i = n - 1; i > 0; i--) below[parent[order[i]]] += below[order[i]];
    for (int x = 1; x <= n; x++) {
        int a = 0, b = 0, a_size = 0, b_size = 0;
        for (int e = head[x]; e >= 0; e = next[e]) {
            int y = to[e];
            int s = parent[y] == x ? below[y] : n - below[x];
            if (s > a_size || (s == a_size && y < a)) {
                b = a;
                b_size = a_size;
                a = y;
                a_size = s;
            } else if (s > b_size || (s == b_size && y < b)) {
                b = y;
                b_size = s;
            }
        }
        first[x] = a;
        second[x] = b;
    }
    for (int start = 1; start <= n; start++) {
        int state = 2 * start, len = 0;
        while (!known[state]) {
            int x = state >> 1;
            int y = state & 1 ? second[x] : first[x];
            trail[len++] = state;
            if (!y) {
                known[state] = x;
                break;
            }
            state = 2 * y + (first[y] == x);
        }
        for (int i = 0; i < len; i++) known[trail[i]] = known[state];
        answer[start - 1] = known[2 * start];
    }
    free(head), free(next), free(to), free(parent), free(order);
    free(below), free(first), free(second), free(known), free(trail);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = malloc(n * sizeof(int));
    int* v = malloc(n * sizeof(int));
    int* answer = malloc(n * sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    stop_camps(n, u, v, answer);
    for (int i = 0; i < n; i++) printf("%d ", answer[i]);
    printf("\n");
    return 0;
}
