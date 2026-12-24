#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root(int* parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}

static int *start, *to, *parent, *size, *head, *tail, *chain, *result;
static char* standing;

static void stand(int tower, int when) {
    standing[tower] = 1;
    for (int e = start[tower]; e < start[tower + 1]; e++) {
        int other = to[e];
        if (!standing[other]) continue;
        int a = root(parent, tower), b = root(parent, other);
        if (a == b) continue;
        int control = root(parent, 1);
        if (a == control || b == control) {
            for (int t = head[a == control ? b : a]; t != 0; t = chain[t]) result[t] = when;
        }
        if (size[a] < size[b]) {
            int hold = a;
            a = b;
            b = hold;
        }
        parent[b] = a;
        size[a] += size[b];
        chain[tail[a]] = head[b];
        tail[a] = tail[b];
    }
}

/* Cable i joins u[i] and v[i]. falls holds d towers in order. Write towers 1..n into answer[0..n-1]. */
void lost_after(int n, int m, const int* u, const int* v, int d, const int* falls, int* answer) {
    start = (int*)calloc(n + 2, sizeof(int));
    to = (int*)malloc((2 * m + 1) * sizeof(int));
    parent = (int*)malloc((n + 1) * sizeof(int));
    size = (int*)malloc((n + 1) * sizeof(int));
    head = (int*)malloc((n + 1) * sizeof(int));
    tail = (int*)malloc((n + 1) * sizeof(int));
    chain = (int*)calloc(n + 1, sizeof(int));
    result = (int*)calloc(n + 1, sizeof(int));
    standing = (char*)calloc(n + 1, 1);
    char* gone = (char*)calloc(n + 1, 1);
    for (int i = 0; i < m; i++) {
        start[u[i]]++;
        start[v[i]]++;
    }
    for (int t = 1; t <= n + 1; t++) start[t] += start[t - 1];
    for (int i = 0; i < m; i++) {
        to[--start[u[i]]] = v[i];
        to[--start[v[i]]] = u[i];
    }
    for (int t = 0; t <= n; t++) {
        parent[t] = head[t] = tail[t] = t;
        size[t] = 1;
    }
    for (int i = 0; i < d; i++) gone[falls[i]] = 1;
    result[1] = -1;
    for (int t = 1; t <= n; t++) {
        if (!gone[t]) stand(t, -1);
    }
    for (int k = d; k >= 1; k--) {
        int tower = falls[k - 1];
        stand(tower, k);
    }
    for (int t = 1; t <= n; t++) answer[t - 1] = result[t];
    free(start);
    free(to);
    free(parent);
    free(size);
    free(head);
    free(tail);
    free(chain);
    free(result);
    free(standing);
    free(gone);
}

int main(void) {
    int n, m, d;
    if (scanf("%d %d %d", &n, &m, &d) != 3) return 0;
    int* u = (int*)malloc((m + 1) * sizeof(int));
    int* v = (int*)malloc((m + 1) * sizeof(int));
    int* falls = (int*)malloc((d + 1) * sizeof(int));
    int* answer = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    for (int i = 0; i < d; i++) scanf("%d", &falls[i]);
    lost_after(n, m, u, v, d, falls, answer);
    for (int i = 0; i < n; i++) printf(i + 1 < n ? "%d " : "%d\n", answer[i]);
    free(u);
    free(v);
    free(falls);
    free(answer);
    return 0;
}
