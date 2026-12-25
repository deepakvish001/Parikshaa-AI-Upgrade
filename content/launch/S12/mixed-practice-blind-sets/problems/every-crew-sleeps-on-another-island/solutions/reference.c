#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* channel i joins u[i] and v[i] with length w[i]. Return the smallest total fuel. */
long long min_fuel(int n, const int* u, const int* v, const int* w) {
    int* head = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* to = (int*)malloc(2 * n * sizeof(int));
    int* len = (int*)malloc(2 * n * sizeof(int));
    for (int i = 0; i <= n; i++) head[i] = -1;
    int e = 0;
    for (int i = 0; i + 1 < n; i++) {
        to[e] = v[i]; len[e] = w[i]; next[e] = head[u[i]]; head[u[i]] = e++;
        to[e] = u[i]; len[e] = w[i]; next[e] = head[v[i]]; head[v[i]] = e++;
    }
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < n; i++) {
        int x = order[i];
        for (int k = head[x]; k >= 0; k = next[k])
            if (to[k] != parent[x]) {
                parent[to[k]] = x;
                order[size++] = to[k];
            }
    }
    long long* done = (long long*)calloc(n + 1, sizeof(long long));
    long long* open_cost = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int x = order[i];
        long long total = 0, loose = 0, extra = 1000000000000000000LL;
        for (int k = head[x]; k >= 0; k = next[k]) {
            int y = to[k];
            if (y == parent[x]) continue;
            long long skip = done[y];
            long long take = len[k] + (done[y] < open_cost[y] ? done[y] : open_cost[y]);
            total += skip < take ? skip : take;
            if (take - skip < extra) extra = take - skip;
            loose += skip;
            if (loose > 1000000000000000000LL) loose = 1000000000000000000LL;
        }
        done[x] = total + (extra > 0 ? extra : 0);
        open_cost[x] = loose;
    }
    long long answer = 2 * done[1];
    free(head); free(next); free(to); free(len);
    free(parent); free(order); free(done); free(open_cost);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* u = (int*)malloc(n * sizeof(int));
    int* v = (int*)malloc(n * sizeof(int));
    int* w = (int*)malloc(n * sizeof(int));
    for (int i = 0; i + 1 < n; i++) scanf("%d %d %d", &u[i], &v[i], &w[i]);
    printf("%lld\n", min_fuel(n, u, v, w));
    free(u); free(v); free(w);
    return 0;
}
