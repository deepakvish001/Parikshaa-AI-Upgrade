#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* trail i: u, v, t, w at e[4 * i .. 4 * i + 3]. answer[0..n-1] is for villages 1..n. */
void wander_times(int n, int k, const int* huts, const int* e, double* answer) {
    int* head = malloc((n + 1) * sizeof(int));
    int* next = malloc(2 * n * sizeof(int));
    int* to = malloc(2 * n * sizeof(int));
    int* width = malloc(2 * n * sizeof(int));
    int* parent = calloc(n + 1, sizeof(int));
    int* up = calloc(n + 1, sizeof(int));
    int* order = malloc(n * sizeof(int));
    char* hut = calloc(n + 1, 1);
    double* top = calloc(n + 1, sizeof(double));
    double* away = calloc(n + 1, sizeof(double));
    double* a = calloc(n + 1, sizeof(double));
    double* b = calloc(n + 1, sizeof(double));
    double* open = calloc(n + 1, sizeof(double));
    double* value = calloc(n + 1, sizeof(double));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int arcs = 0;
    for (int i = 0; i < n - 1; i++) {
        for (int side = 0; side < 2; side++) {
            int u = e[4 * i + side], v = e[4 * i + 1 - side];
            to[arcs] = v;
            width[arcs] = e[4 * i + 3];
            next[arcs] = head[u];
            head[u] = arcs++;
            top[u] += (double)e[4 * i + 2] * e[4 * i + 3];
        }
    }
    for (int i = 0; i < k; i++) hut[huts[i]] = 1;
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int u = order[i];
        for (int j = head[u]; j >= 0; j = next[j]) {
            int v = to[j];
            if (v != parent[u]) {
                parent[v] = u;
                up[v] = width[j];
                order[size++] = v;
            }
        }
    }
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], p = parent[v];
        if (hut[v]) {
            open[v] = 1;
        } else {
            double below = up[v] + away[v];
            if (below > 0) a[v] = top[v] / below, b[v] = up[v] / below, open[v] = away[v] / below;
        }
        if (p) {
            top[p] += up[v] * a[v];
            away[p] += up[v] * open[v];
        }
    }
    for (int i = 0; i < n; i++) {
        int v = order[i];
        value[v] = a[v] + b[v] * value[parent[v]];
    }
    for (int v = 1; v <= n; v++) answer[v - 1] = value[v];
    free(head);
    free(next);
    free(to);
    free(width);
    free(parent);
    free(up);
    free(order);
    free(hut);
    free(top);
    free(away);
    free(a);
    free(b);
    free(open);
    free(value);
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* huts = malloc(k * sizeof(int));
    for (int i = 0; i < k; i++) scanf("%d", &huts[i]);
    int* e = malloc(4 * n * sizeof(int));
    for (int i = 0; i < 4 * (n - 1); i++) scanf("%d", &e[i]);
    double* answer = malloc(n * sizeof(double));
    wander_times(n, k, huts, e, answer);
    for (int i = 0; i < n; i++) printf("%.9f ", answer[i]);
    printf("\n");
    free(huts);
    free(e);
    free(answer);
    return 0;
}
