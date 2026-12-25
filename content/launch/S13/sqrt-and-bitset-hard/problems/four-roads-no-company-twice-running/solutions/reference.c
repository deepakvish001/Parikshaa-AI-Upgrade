#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int up(const void* p, const void* q) {
    int a = *(const int*)p, b = *(const int*)q;
    return (a > b) - (a < b);
}

/* roads[i] = {a, b, company}. Returns the number of loop drives with the discount. */
long long toll_loops(int n, int k, int m, int (*roads)[3]) {
    int* degree = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(m + 2, sizeof(int));
    int* place = (int*)calloc(n + 1, sizeof(int));
    int* first = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* near = (int*)malloc(2 * (size_t)m * sizeof(int));
    for (int i = 0; i < m; i++) {
        degree[roads[i][0]]++;
        degree[roads[i][1]]++;
    }
    for (int j = 1; j <= n; j++) from[degree[j] + 1]++;
    for (int d = 1; d <= m + 1; d++) from[d] += from[d - 1];
    for (int j = 1; j <= n; j++) {
        place[j] = from[degree[j]]++;
        first[place[j] + 1] = degree[j];
    }
    for (int i = 0; i < n; i++) first[i + 1] += first[i];
    for (int i = 0; i < m; i++) {
        int a = place[roads[i][0]], b = place[roads[i][1]], c = roads[i][2] - 1;
        near[first[a] + used[a]++] = b * k + c;
        near[first[b] + used[b]++] = a * k + c;
    }
    for (int i = 0; i < n; i++) qsort(near + first[i], used[i], sizeof(int), up);
    int* by_end = (int*)calloc(n, sizeof(int));
    int* by_start = (int*)calloc((size_t)n * k, sizeof(int));
    int* by_last = (int*)calloc((size_t)n * k, sizeof(int));
    int* exact = (int*)calloc((size_t)n * k * k, sizeof(int));
    long long total = 0;
    for (int u = 0; u < n; u++) {
        for (int pass = 0; pass < 2; pass++) {
            for (int i = first[u]; i < first[u + 1]; i++) {
                int v = near[i] / k, x = near[i] % k;
                if (v >= u) break;
                for (int j = first[v]; j < first[v + 1]; j++) {
                    int last = near[j], w = last / k;
                    if (w >= u) break;
                    if (last - w * k == x) continue;
                    int start = w * k + x, both = last * k + x;
                    if (pass == 0) {
                        total += by_end[w]++;
                        total -= by_start[start]++;
                        total -= by_last[last]++;
                        total += exact[both]++;
                    } else {
                        by_end[w] = by_start[start] = by_last[last] = exact[both] = 0;
                    }
                }
            }
        }
    }
    free(degree); free(from); free(place); free(first); free(used); free(near);
    free(by_end); free(by_start); free(by_last); free(exact);
    return total;
}

int main(void) {
    int n, m, k;
    if (scanf("%d %d %d", &n, &m, &k) != 3) return 0;
    int (*roads)[3] = malloc((size_t)m * sizeof(*roads));
    for (int i = 0; i < m; i++) scanf("%d %d %d", &roads[i][0], &roads[i][1], &roads[i][2]);
    printf("%lld\n", toll_loops(n, k, m, roads));
    free(roads);
    return 0;
}
