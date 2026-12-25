#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return x < y ? -1 : x > y ? 1 : 0;
}

/* want[i] and fine[i] are for rooms 1..n; corridor j joins u[j] and v[j] and costs w[j]. */
long long cheapest_lines(int n, const long long* want, const long long* fine, const int* u, const int* v, const long long* w) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    for (int j = 0; j < n - 1; j++) { start[u[j] + 1]++; start[v[j] + 1]++; }
    for (int i = 1; i <= n + 1; i++) start[i] += start[i - 1];
    int* place = (int*)malloc((n + 2) * sizeof(int));
    memcpy(place, start, (n + 2) * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    long long* cost = (long long*)malloc(2 * n * sizeof(long long));
    for (int j = 0; j < n - 1; j++) {
        to[place[u[j]]] = v[j]; cost[place[u[j]]++] = w[j];
        to[place[v[j]]] = u[j]; cost[place[v[j]]++] = w[j];
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    long long* cost_up = (long long*)calloc(n + 1, sizeof(long long));
    long long* base = (long long*)calloc(n + 1, sizeof(long long));
    order[0] = 1;
    int size = 1;
    for (int h = 0; h < size; h++) {
        int room = order[h];
        for (int e = start[room]; e < start[room + 1]; e++) {
            int other = to[e];
            if (other == parent[room]) continue;
            parent[other] = room;
            cost_up[other] = cost[e];
            order[size++] = other;
        }
    }
    long long* changes = (long long*)malloc(2 * n * sizeof(long long));
    int* filled = (int*)calloc(n + 1, sizeof(int));
    long long result[2] = {0, 0};
    for (int h = n - 1; h >= 0; h--) {
        int room = order[h];
        long long* mine = changes + start[room];
        qsort(mine, filled[room], sizeof(long long), by_value);
        for (int up = 0; up <= (room > 1 ? 1 : 0); up++) {
            long long running = base[room];
            long long best = running + fine[room] * llabs(up - want[room]);
            for (int t = 1; t <= filled[room]; t++) {
                running += mine[t - 1];
                long long total = running + fine[room] * llabs(t + up - want[room]);
                if (total < best) best = total;
            }
            result[up] = best;
        }
        if (room > 1) {
            int p = parent[room];
            base[p] += result[0];
            changes[start[p] + filled[p]++] = result[1] + cost_up[room] - result[0];
        }
    }
    long long answer = result[0];
    free(start); free(place); free(to); free(cost); free(parent); free(order);
    free(cost_up); free(base); free(changes); free(filled);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* want = (long long*)calloc(n + 1, sizeof(long long));
    long long* fine = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) scanf("%lld", &want[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &fine[i]);
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    long long* w = (long long*)malloc(n * sizeof(long long));
    for (int j = 0; j < n - 1; j++) scanf("%d %d %lld", &u[j], &v[j], &w[j]);
    printf("%lld\n", cheapest_lines(n, want, fine, u, v, w));
    free(want); free(fine); free(u); free(v); free(w);
    return 0;
}
