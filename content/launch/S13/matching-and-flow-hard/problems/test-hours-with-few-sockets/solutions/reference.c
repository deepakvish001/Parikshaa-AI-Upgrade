#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int *lft, *rgt, *hour_of, *load_of, *path_of, *at_cell;
static int width;

static int* cell(int node, int h) { return &at_cell[(size_t)node * width + h]; }

static int chain(int node, int p, int q) {
    int n = 0;
    int t = *cell(node, p);
    while (t >= 0) {
        path_of[n++] = t;
        node = lft[t] + rgt[t] - node;
        int keep = p;
        p = q;
        q = keep;
        t = *cell(node, p);
    }
    return n;
}

static void turn(int n, int p, int q) {
    for (int i = 0; i < n; i++) {
        int t = path_of[i];
        *cell(lft[t], hour_of[t]) = -1;
        *cell(rgt[t], hour_of[t]) = -1;
        load_of[hour_of[t]]--;
    }
    for (int i = 0; i < n; i++) {
        int t = path_of[i];
        hour_of[t] = p + q - hour_of[t];
        *cell(lft[t], hour_of[t]) = t;
        *cell(rgt[t], hour_of[t]) = t;
        load_of[hour_of[t]]++;
    }
}

static int free_hour(int node) {
    int h = 1;
    while (*cell(node, h) != -1) h++;
    return h;
}

/* Test i needs chemist u[i] and machine v[i]. Fill plan[i] with its hour and return the hours. */
int plan_tests(int a, int b, int k, int e, const int* u, const int* v, int* plan) {
    int nodes = a + b;
    int hours = (e + k - 1) / k;
    int* degree = (int*)calloc(nodes, sizeof(int));
    lft = (int*)malloc(e * sizeof(int));
    rgt = (int*)malloc(e * sizeof(int));
    path_of = (int*)malloc((e + 1) * sizeof(int));
    hour_of = plan;
    for (int i = 0; i < e; i++) {
        lft[i] = u[i] - 1;
        rgt[i] = a + v[i] - 1;
        if (++degree[lft[i]] > hours) hours = degree[lft[i]];
        if (++degree[rgt[i]] > hours) hours = degree[rgt[i]];
    }
    width = hours + 1;
    at_cell = (int*)malloc((size_t)nodes * width * sizeof(int));
    for (size_t i = 0; i < (size_t)nodes * width; i++) at_cell[i] = -1;
    load_of = (int*)calloc(width, sizeof(int));
    for (int i = 0; i < e; i++) {
        int p = free_hour(lft[i]), q = free_hour(rgt[i]);
        if (*cell(rgt[i], p) != -1) turn(chain(rgt[i], p, q), p, q);
        hour_of[i] = p;
        *cell(lft[i], p) = i;
        *cell(rgt[i], p) = i;
        load_of[p]++;
    }
    int q = 1;
    for (int p = 1; p <= hours; p++) {
        while (load_of[p] > k) {
            while (load_of[q] >= k) q++;
            for (int node = 0; node < nodes; node++) {
                if (*cell(node, p) < 0 || *cell(node, q) != -1) continue;
                int n = chain(node, p, q);
                if (n % 2 == 1) {
                    turn(n, p, q);
                    if (load_of[p] == k || load_of[q] == k) break;
                }
            }
        }
    }
    return hours;
}

int main(void) {
    int a, b, e, k;
    if (scanf("%d %d %d %d", &a, &b, &e, &k) != 4) return 0;
    int* u = (int*)malloc(e * sizeof(int));
    int* v = (int*)malloc(e * sizeof(int));
    int* plan = (int*)calloc(e, sizeof(int));
    for (int i = 0; i < e; i++) scanf("%d %d", &u[i], &v[i]);
    printf("%d\n", plan_tests(a, b, k, e, u, v, plan));
    for (int i = 0; i < e; i++) printf("%d%c", plan[i], i + 1 < e ? ' ' : '\n');
    return 0;
}
