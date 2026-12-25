#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Costume i can go to tailors list[start[i] .. start[i + 1] - 1]. Returns the sum, writes the last hour. */
long long total_waiting(int n, int m, const int* start, const int* list, int* last_hour) {
    static int held[1001][1001], load[1001], from[1001], moved[1001], line[1001];
    static char seen[1001];
    long long total = 0;
    memset(load, 0, sizeof load);
    for (int i = 0; i < n; i++) {
        int size = 0;
        memset(seen, 0, sizeof seen);
        memset(from, 0, sizeof from);
        for (int e = start[i]; e < start[i + 1]; e++) {
            seen[list[e]] = 1;
            line[size++] = list[e];
        }
        int best = line[0];
        for (int h = 0; h < size; h++) {
            int t = line[h];
            if (load[t] < load[best]) best = t;
            if (load[best] == 0) break;
            for (int a = 0; a < load[t]; a++) {
                int x = held[t][a];
                for (int e = start[x]; e < start[x + 1]; e++) {
                    int u = list[e];
                    if (!seen[u]) {
                        seen[u] = 1;
                        from[u] = t;
                        moved[u] = x;
                        line[size++] = u;
                    }
                }
            }
        }
        int u = best;
        while (from[u]) {
            int t = from[u], x = moved[u], a = 0;
            while (held[t][a] != x) a++;
            held[t][a] = held[t][--load[t]];
            held[u][load[u]++] = x;
            u = t;
        }
        held[u][load[u]++] = i;
        total += load[best];
    }
    int last = 0;
    for (int t = 1; t <= m; t++)
        if (load[t] > last) last = load[t];
    *last_hour = last;
    return total;
}

int main(void) {
    static int start[1001], list[5000];
    int n, m, size = 0, last;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) {
        int t;
        if (scanf("%d", &t) != 1) return 0;
        start[i] = size;
        while (t--)
            if (scanf("%d", &list[size++]) != 1) return 0;
    }
    start[n] = size;
    long long total = total_waiting(n, m, start, list, &last);
    printf("%lld %d\n", total, last);
    return 0;
}
