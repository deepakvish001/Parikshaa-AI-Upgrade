#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* lanes[i] holds u, v, cost. Return the largest profit. */
long long best_profit(int n, const long long* worth, int lanes[][3]) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* next = (int*)calloc(2 * n, sizeof(int));
    int* to = (int*)calloc(2 * n, sizeof(int));
    int* price = (int*)calloc(2 * n, sizeof(int));
    int used = 1;
    for (int i = 0; i < n - 1; i++) {
        for (int side = 0; side < 2; side++) {
            int from = lanes[i][side];
            to[used] = lanes[i][1 - side];
            price[used] = lanes[i][2];
            next[used] = head[from];
            head[from] = used++;
        }
    }
    int* up = (int*)calloc(n + 1, sizeof(int));
    int* pay = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)calloc(n, sizeof(int));
    order[0] = 1;
    int size = 1;
    for (int i = 0; i < size; i++) {
        int node = order[i];
        for (int e = head[node]; e > 0; e = next[e]) {
            if (to[e] == up[node]) continue;
            up[to[e]] = node;
            pay[to[e]] = price[e];
            order[size++] = to[e];
        }
    }
    long long* closed = (long long*)calloc(n + 1, sizeof(long long));
    long long* alone = (long long*)calloc(n + 1, sizeof(long long));
    long long* gain = (long long*)calloc(n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) alone[i] = worth[i - 1];
    for (int i = n - 1; i >= 1; i--) {
        int child = order[i], node = up[child];
        long long open = alone[child] + gain[child];
        closed[node] += closed[child] > open ? closed[child] : open;
        long long extra = alone[child] - pay[child] - closed[child];
        if (extra > gain[node]) gain[node] = extra;
        alone[node] += closed[child];
    }
    long long open = alone[1] + gain[1];
    return closed[1] > open ? closed[1] : open;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* worth = (long long*)calloc(n, sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &worth[i]);
    int (*lanes)[3] = calloc(n, sizeof(*lanes));
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &lanes[i][0], &lanes[i][1], &lanes[i][2]);
    printf("%lld\n", best_profit(n, worth, lanes));
    return 0;
}
