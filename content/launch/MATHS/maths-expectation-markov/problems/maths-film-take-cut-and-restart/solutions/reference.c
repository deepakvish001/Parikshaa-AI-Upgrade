#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* t[v] is the filming time from mark v (t[0] unused); path i goes from a[i] to b[i]. Returns the least expected minutes. */
double take_minutes(int n, int m, int r, const int* t, const int* a, const int* b) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(m * sizeof(int));
    int* degree = (int*)calloc(n + 1, sizeof(int));
    double* cost = (double*)calloc(n + 1, sizeof(double));
    double* good = (double*)calloc(n + 1, sizeof(double));
    for (int v = 0; v <= n; v++) head[v] = -1;
    for (int i = 0; i < m; i++) {
        next[i] = head[a[i]];
        head[a[i]] = i;
        degree[a[i]]++;
    }
    double best = 1e300;
    while (1) {
        cost[n] = 0.0;
        good[n] = 1.0;
        for (int v = n - 1; v >= 1; v--) {
            double spend = r, chance = 0.0;
            if (degree[v] > 0) {
                double sum = 0.0, wins = 0.0;
                for (int e = head[v]; e >= 0; e = next[e]) {
                    sum += cost[b[e]];
                    wins += good[b[e]];
                }
                spend = t[v] + sum / degree[v];
                chance = wins / degree[v];
                if (v > 1 && best < 1e300 && spend - r >= chance * best) {
                    spend = r;
                    chance = 0.0;
                }
            }
            cost[v] = spend;
            good[v] = chance;
        }
        double value = cost[1] / good[1];
        if (value >= best * (1 - 1e-12)) break;
        best = value;
    }
    free(head);
    free(next);
    free(degree);
    free(cost);
    free(good);
    return best;
}

int main(void) {
    int n, m, r;
    if (scanf("%d %d %d", &n, &m, &r) != 3) return 0;
    int* t = (int*)calloc(n + 1, sizeof(int));
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    for (int v = 1; v < n; v++) scanf("%d", &t[v]);
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    printf("%.6f\n", take_minutes(n, m, r, t, a, b));
    free(t);
    free(a);
    free(b);
    return 0;
}
