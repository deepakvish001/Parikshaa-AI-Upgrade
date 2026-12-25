#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent[30005], colour[30005], size_of[30005], ringed[30005];
static const int* earn;

static int root(int x, int* side) {
    *side = 0;
    while (parent[x] != x) {
        *side ^= colour[x];
        x = parent[x];
    }
    return x;
}

static int richer(const void* p, const void* q) {
    int a = earn[*(const int*)p], b = earn[*(const int*)q];
    return (a < b) - (a > b);
}

/* cord i joins u[i] and v[i] and earns w[i]. Returns the largest total earning. */
long long best_cords(int n, int m, const int* u, const int* v, const int* w) {
    for (int i = 0; i <= n; i++) {
        parent[i] = i;
        colour[i] = 0;
        size_of[i] = 1;
        ringed[i] = 0;
    }
    int* order = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) order[i] = i;
    earn = w;
    qsort(order, m, sizeof(int), richer);
    long long total = 0;
    for (int j = 0; j < m; j++) {
        int i = order[j], pa, pb;
        int a = root(u[i], &pa), b = root(v[i], &pb);
        if (a == b) {
            if (ringed[a] || pa != pb) continue;
            ringed[a] = 1;
        } else {
            if (ringed[a] && ringed[b]) continue;
            if (size_of[a] < size_of[b]) {
                int s = a;
                a = b;
                b = s;
            }
            parent[b] = a;
            colour[b] = pa ^ pb ^ 1;
            size_of[a] += size_of[b];
            ringed[a] |= ringed[b];
        }
        total += w[i];
    }
    free(order);
    return total;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int *u = malloc((m + 1) * sizeof(int)), *v = malloc((m + 1) * sizeof(int)), *w = malloc((m + 1) * sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", best_cords(n, m, u, v, w));
    free(u); free(v); free(w);
    return 0;
}
