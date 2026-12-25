#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char reach[500][500];
static int taker[500], adj[500][500], adj_n[500];
static char seen[500];

int augment(int u) {
    for (int a = 0; a < adj_n[u]; a++) {
        int v = adj[u][a];
        if (seen[v]) continue;
        seen[v] = 1;
        if (taker[v] < 0 || augment(taker[v])) {
            taker[v] = u;
            return 1;
        }
    }
    return 0;
}

/* Door i goes from u[i] to v[i]. Write the chosen rooms into rooms and return their number. */
int camera_rooms(int n, int m, const int* u, const int* v, int* rooms) {
    static int head[500], nxt[3000], stack[500], reps[500];
    static char matched[500], left[500], right[500];
    int size = 0, top = 0, count = 0;
    memset(head, -1, sizeof head);
    for (int i = 0; i < m; i++) {
        nxt[i] = head[u[i] - 1];
        head[u[i] - 1] = i;
    }
    for (int s = 0; s < n; s++) {
        top = 0;
        stack[top++] = s;
        reach[s][s] = 1;
        while (top > 0) {
            int x = stack[--top];
            for (int e = head[x]; e >= 0; e = nxt[e]) {
                int w = v[e] - 1;
                if (!reach[s][w]) {
                    reach[s][w] = 1;
                    stack[top++] = w;
                }
            }
        }
    }
    for (int b = 0; b < n; b++) {
        int first = 1;
        for (int a = 0; a < b; a++)
            if (reach[a][b] && reach[b][a]) first = 0;
        if (first) reps[size++] = b;
    }
    for (int i = 0; i < size; i++)
        for (int j = 0; j < size; j++)
            if (i != j && reach[reps[i]][reps[j]]) adj[reps[i]][adj_n[reps[i]]++] = reps[j];
    memset(taker, -1, sizeof taker);
    for (int i = 0; i < size; i++) {
        memset(seen, 0, sizeof seen);
        augment(reps[i]);
    }
    for (int b = 0; b < n; b++)
        if (taker[b] >= 0) matched[taker[b]] = 1;
    top = 0;
    for (int i = 0; i < size; i++)
        if (!matched[reps[i]]) {
            left[reps[i]] = 1;
            stack[top++] = reps[i];
        }
    while (top > 0) {
        int x = stack[--top];
        for (int a = 0; a < adj_n[x]; a++) {
            int b = adj[x][a], w = taker[b];
            right[b] = 1;
            if (w >= 0 && !left[w]) {
                left[w] = 1;
                stack[top++] = w;
            }
        }
    }
    for (int i = 0; i < size; i++)
        if (left[reps[i]] && !right[reps[i]]) rooms[count++] = reps[i] + 1;
    return count;
}

int main(void) {
    static int u[3000], v[3000], rooms[500];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++)
        if (scanf("%d %d", &u[i], &v[i]) != 2) return 0;
    int count = camera_rooms(n, m, u, v, rooms);
    printf("%d\n", count);
    for (int i = 0; i < count; i++) printf("%d%c", rooms[i], i + 1 < count ? ' ' : '\n');
    return 0;
}
