#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BASE 65536LL /* one number holds (value, belts): value * BASE + belts */

static int larger_first(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x < y) - (x > y);
}

static long long solve(int n, long long price, const int* up, const int* sockets, const int* tonnes, const int* start,
                       int* filled, long long* gains) {
    memset(filled, 0, (size_t)(n + 2) * sizeof(int));
    long long total = 0;
    for (int v = n; v >= 1; v--) {
        int room = sockets[v], many = filled[v];
        if (room == 0) continue;
        long long* mine = gains + start[v];
        if (many > 1 && many >= room) qsort(mine, many, sizeof(long long), larger_first);
        long long held = 0, whole = 0;
        for (int j = 0; j < many && j < room; j++) {
            whole += mine[j];
            if (j < room - 1) held += mine[j];
        }
        total += whole;
        if (v > 1) {
            long long gain = (tonnes[v] - price) * BASE + 1 + held - whole;
            int p = up[v];
            if (gain > 0) gains[start[p] + filled[p]++] = gain;
        }
    }
    return total;
}

/* up[i] and tonnes[i] for i = 2..n, sockets[i] for i = 1..n. Return the most tonnes or -1. */
long long most_coal(int n, int k, const int* up, const int* sockets, const int* tonnes) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* filled = (int*)calloc(n + 2, sizeof(int));
    long long* gains = (long long*)calloc(n + 1, sizeof(long long));
    for (int v = 2; v <= n; v++) start[up[v] + 1]++;
    for (int v = 1; v <= n + 1; v++) start[v] += start[v - 1];
    long long low = -1, high = 1;
    for (int v = 2; v <= n; v++) {
        low -= tonnes[v];
        if (tonnes[v] + 1 > high) high = tonnes[v] + 1;
    }
    long long best = solve(n, low, up, sockets, tonnes, start, filled, gains);
    long long answer = -1;
    if (best % BASE >= k) {
        while (high - low > 1) {
            long long price = low + (high - low) / 2;
            long long now = solve(n, price, up, sockets, tonnes, start, filled, gains);
            if (now % BASE >= k) {
                low = price;
                best = now;
            } else {
                high = price;
            }
        }
        answer = best / BASE + low * k;
    }
    free(start);
    free(filled);
    free(gains);
    return answer;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* sockets = (int*)calloc(n + 1, sizeof(int));
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* tonnes = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &sockets[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &up[i]);
    for (int i = 2; i <= n; i++) scanf("%d", &tonnes[i]);
    printf("%lld\n", most_coal(n, k, up, sockets, tonnes));
    free(sockets);
    free(up);
    free(tonnes);
    return 0;
}
