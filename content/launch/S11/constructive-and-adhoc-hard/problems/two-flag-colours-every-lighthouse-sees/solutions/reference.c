#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Route e joins u[e] and v[e]. Write m letters 'R' or 'W' into colour, then a '\0'. */
void paint_flags(int n, int m, const int* u, const int* v, char* colour) {
    int room = 2 * (m + n);
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* to = (int*)malloc(room * sizeof(int));
    int* id = (int*)malloc(room * sizeof(int));
    int* next = (int*)malloc(room * sizeof(int));
    int half = 0, total = m;
    for (int x = 0; x <= n; x++) head[x] = -1;
    for (int e = 0; e < m; e++) {
        degree[u[e]]++;
        degree[v[e]]++;
        to[half] = v[e], id[half] = e, next[half] = head[u[e]], head[u[e]] = half++;
        to[half] = u[e], id[half] = e, next[half] = head[v[e]], head[v[e]] = half++;
    }
    for (int x = 1; x <= n; x++) {
        if (degree[x] % 2 == 0) continue;
        to[half] = x, id[half] = total, next[half] = head[0], head[0] = half++;
        to[half] = 0, id[half] = total, next[half] = head[x], head[x] = half++;
        total++;
    }
    int* order = (int*)malloc((2 * n + 1) * sizeof(int));
    int starts = 0;
    order[starts++] = 0;
    for (int x = 1; x <= n; x++)
        if (degree[x] >= 4) order[starts++] = x;
    for (int x = 1; x <= n; x++) order[starts++] = x;
    char* used = (char*)calloc(total, 1);
    int* at = (int*)malloc((total + 1) * sizeof(int));
    int* by = (int*)malloc((total + 1) * sizeof(int));
    int* tour = (int*)malloc(total * sizeof(int));
    for (int s = 0; s < starts; s++) {
        int top = 0, len = 0;
        at[0] = order[s];
        by[0] = -1;
        while (top >= 0) {
            int x = at[top];
            while (head[x] >= 0 && used[id[head[x]]]) head[x] = next[head[x]];
            if (head[x] >= 0) {
                int h = head[x];
                used[id[h]] = 1;
                top++;
                at[top] = to[h];
                by[top] = id[h];
            } else {
                if (by[top] >= 0) tour[len++] = by[top];
                top--;
            }
        }
        for (int i = 0; i < len; i++)
            if (tour[i] < m) colour[tour[i]] = "RW"[i % 2];
    }
    colour[m] = '\0';
    free(degree), free(head), free(to), free(id), free(next);
    free(order), free(used), free(at), free(by), free(tour);
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    char* colour = (char*)calloc(m + 1, 1);
    for (int e = 0; e < m; e++) scanf("%d %d", &u[e], &v[e]);
    paint_flags(n, m, u, v, colour);
    printf("%s\n", colour);
    free(u), free(v), free(colour);
    return 0;
}
