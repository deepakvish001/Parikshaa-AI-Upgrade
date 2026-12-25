#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Road i joins u[i] and v[i]. answer[s - 1] must get the answer for village s. */
void first_winning_step(int n, const int* u, const int* v, int* answer) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int edges = 0;
    for (int i = 0; i < n - 1; i++) {
        to[++edges] = v[i];
        next[edges] = head[u[i]];
        head[u[i]] = edges;
        to[++edges] = u[i];
        next[edges] = head[v[i]];
        head[v[i]] = edges;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    for (int at = 0, size = 1; at < size; at++) {
        int x = order[at];
        for (int e = head[x]; e != 0; e = next[e])
            if (to[e] != parent[x]) {
                parent[to[e]] = x;
                order[size++] = to[e];
            }
    }
    int* lose_below = (int*)calloc(n + 1, sizeof(int));
    int* total = (int*)calloc(n + 1, sizeof(int));
    char* parent_loses = (char*)calloc(n + 1, 1);
    for (int at = n - 1; at >= 1; at--) {
        int c = order[at];
        if (lose_below[c] == 0) lose_below[parent[c]]++;
    }
    for (int x = 1; x <= n; x++) total[x] = lose_below[x];
    for (int at = 1; at < n; at++) {
        int c = order[at], p = parent[c];
        if (total[p] - (lose_below[c] == 0 ? 1 : 0) == 0) {
            parent_loses[c] = 1;
            total[c]++;
        }
    }
    for (int s = 1; s <= n; s++) {
        int best = 0;
        for (int e = head[s]; e != 0; e = next[e]) {
            int y = to[e];
            int loses = y == parent[s] ? parent_loses[s] : lose_below[y] == 0;
            if (loses && (best == 0 || y < best)) best = y;
        }
        answer[s - 1] = best;
    }
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)calloc(n, sizeof(int));
    int* v = (int*)calloc(n, sizeof(int));
    int* answer = (int*)calloc(n, sizeof(int));
    for (int i = 0; i < n - 1; i++) scanf("%d %d", &u[i], &v[i]);
    first_winning_step(n, u, v, answer);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
