#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *gate, *depth, *jump;

static int meet(int a, int b) {
    if (depth[a] < depth[b]) {
        int t = a;
        a = b;
        b = t;
    }
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : gate[a];
    while (a != b) {
        if (jump[a] != jump[b]) {
            a = jump[a];
            b = jump[b];
        } else {
            a = gate[a];
            b = gate[b];
        }
    }
    return a;
}

/* link i goes from u[i] to v[i]. Return the sum over all pairs. */
long long shared_stations(int n, int m, const int* u, const int* v) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* waiting = (int*)calloc(n + 1, sizeof(int));
    int* out = (int*)calloc(m, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    long long* size = (long long*)calloc(n + 1, sizeof(long long));
    gate = (int*)calloc(n + 1, sizeof(int));
    depth = (int*)calloc(n + 1, sizeof(int));
    jump = (int*)calloc(n + 1, sizeof(int));
    for (int i = 0; i < m; i++) {
        start[u[i]]++;
        waiting[v[i]]++;
    }
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    for (int i = m - 1; i >= 0; i--) out[--start[u[i]]] = v[i];
    for (int i = 0; i <= n; i++) {
        jump[i] = 1;
        size[i] = 1;
    }
    int found = 0;
    order[found++] = 1;
    for (int i = 0; i < found; i++) {
        int s = order[i];
        if (s != 1) {
            int p = gate[s], q = jump[p];
            depth[s] = depth[p] + 1;
            jump[s] = depth[p] - depth[q] == depth[q] - depth[jump[q]] ? jump[q] : p;
        }
        for (int j = start[s]; j < start[s + 1]; j++) {
            int x = out[j];
            gate[x] = gate[x] == 0 ? s : meet(gate[x], s);
            if (--waiting[x] == 0) order[found++] = x;
        }
    }
    long long total = 0;
    for (int i = n - 1; i > 0; i--) {
        int s = order[i];
        size[gate[s]] += size[s];
        total += size[s] * (size[s] - 1) / 2;
    }
    free(start);
    free(waiting);
    free(out);
    free(order);
    free(size);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)calloc(m, sizeof(int));
    int* v = (int*)calloc(m, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%lld\n", shared_stations(n, m, u, v));
    return 0;
}
