#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* power is indexed 1..n, tunnel i (0-based) joins from[i] and to[i]. Returns the smallest total power. */
long long least_power(int n, const int* power, const int* from, const int* to, const int* gaps) {
    const long long INF = 2000000000000000000LL;
    int* room = (int*)malloc((n + 1) * sizeof(int));
    int* first = (int*)malloc((n + 1) * sizeof(int));
    int* next = (int*)malloc(2 * n * sizeof(int));
    int* parent = (int*)calloc(n + 1, sizeof(int));
    int* wall = (int*)calloc(n + 1, sizeof(int));
    int* order = (int*)malloc(n * sizeof(int));
    int* start = (int*)calloc(n + 2, sizeof(int));
    for (int v = 0; v <= n; v++) room[v] = 1, first[v] = -1;
    for (int i = 0; i < n - 1; i++) {
        next[2 * i] = first[from[i]];
        first[from[i]] = 2 * i;
        next[2 * i + 1] = first[to[i]];
        first[to[i]] = 2 * i + 1;
        room[from[i]] += 2 * gaps[i] - 1;
        room[to[i]] += 2 * gaps[i] - 1;
    }
    int used = 0, widest = 1;
    order[used++] = 1;
    for (int i = 0; i < used; i++) {
        int v = order[i];
        for (int e = first[v]; e >= 0; e = next[e]) {
            int u = e % 2 == 0 ? to[e / 2] : from[e / 2];
            if (u == parent[v]) continue;
            parent[u] = v;
            wall[u] = gaps[e / 2];
            order[used++] = u;
        }
    }
    for (int v = 1; v <= n; v++) {
        start[v + 1] = start[v] + room[v] + 1;
        if (room[v] > widest) widest = room[v];
    }
    long long* cells = (long long*)calloc(start[n + 1] + 1, sizeof(long long));
    long long* base = (long long*)calloc(n + 1, sizeof(long long));
    long long* left = (long long*)malloc((widest + 2) * sizeof(long long));
    long long* right = (long long*)malloc((widest + 2) * sizeof(long long));
    for (int i = n - 1; i >= 0; i--) {
        int v = order[i], high = room[v], p = parent[v], gap = wall[v];
        long long* mine = cells + start[v];
        left[0] = right[high + 1] = INF;
        for (int c = 1; c <= high; c++) {
            mine[c] += (long long)power[v] * c;
            left[c] = left[c - 1] < mine[c] ? left[c - 1] : mine[c];
        }
        for (int c = high; c >= 1; c--) right[c] = right[c + 1] < mine[c] ? right[c + 1] : mine[c];
        long long lowest = left[high];
        base[p] += base[v] + lowest;
        if (p == 0) break;
        long long* up = cells + start[p];
        for (int c = 1; c <= room[p] && c < high + gap; c++) {
            long long a = c > gap ? left[c - gap] : INF;
            long long b = c + gap <= high ? right[c + gap] : INF;
            up[c] += (a < b ? a : b) - lowest;
        }
    }
    long long answer = base[0];
    free(room); free(first); free(next); free(parent); free(wall); free(order);
    free(start); free(cells); free(base); free(left); free(right);
    return answer;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* power = (int*)calloc(n + 1, sizeof(int));
    int* from = (int*)calloc(n, sizeof(int));
    int* to = (int*)calloc(n, sizeof(int));
    int* gaps = (int*)calloc(n, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &power[i]);
    for (int i = 0; i < n - 1; i++) scanf("%d %d %d", &from[i], &to[i], &gaps[i]);
    printf("%lld\n", least_power(n, power, from, to, gaps));
    free(power);
    free(from);
    free(to);
    free(gaps);
    return 0;
}
