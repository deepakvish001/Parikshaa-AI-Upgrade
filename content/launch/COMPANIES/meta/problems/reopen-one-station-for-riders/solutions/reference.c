#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* w and is_open are 1-indexed; link i joins us[i] and vs[i]. Returns the station and writes the value. */
int reopen_station(int n, const long long* w, const int* is_open, int m, const int* us, const int* vs, long long* out_value) {
    int* head = (int*)calloc(n + 1, sizeof(int));
    int* link = (int*)calloc(2 * m + 1, sizeof(int));
    int* to = (int*)calloc(2 * m + 1, sizeof(int));
    int edges = 0;
    for (int i = 0; i < m; i++) {
        to[++edges] = vs[i];
        link[edges] = head[us[i]];
        head[us[i]] = edges;
        to[++edges] = us[i];
        link[edges] = head[vs[i]];
        head[vs[i]] = edges;
    }
    int* zone = (int*)calloc(n + 1, sizeof(int));
    int* used = (int*)calloc(n + 1, sizeof(int));
    int* todo = (int*)calloc(n + 1, sizeof(int));
    long long* value = (long long*)calloc(n + 1, sizeof(long long));
    int zones = 0, station = 0;
    long long best = 0;
    for (int s = 1; s <= n; s++) {
        if (!is_open[s] || zone[s]) continue;
        zone[s] = ++zones;
        int size = 0;
        todo[size++] = s;
        long long total = 0;
        while (size > 0) {
            int a = todo[--size];
            total += w[a];
            for (int e = head[a]; e; e = link[e]) {
                int b = to[e];
                if (is_open[b] && !zone[b]) {
                    zone[b] = zones;
                    todo[size++] = b;
                }
            }
        }
        value[zones] = total;
        if (total > best) best = total;
    }
    for (int c = 1; c <= n; c++) {
        if (is_open[c]) continue;
        long long total = w[c];
        for (int e = head[c]; e; e = link[e]) {
            int z = zone[to[e]];
            if (z && used[z] != c) {
                used[z] = c;
                total += value[z];
            }
        }
        if (total > best) {
            best = total;
            station = c;
        }
    }
    free(head);
    free(link);
    free(to);
    free(zone);
    free(used);
    free(todo);
    free(value);
    *out_value = best;
    return station;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    long long* w = (long long*)calloc(n + 1, sizeof(long long));
    int* is_open = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%lld", &w[i]);
    for (int i = 1; i <= n; i++) scanf("%d", &is_open[i]);
    int* us = (int*)calloc(m + 1, sizeof(int));
    int* vs = (int*)calloc(m + 1, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &us[i], &vs[i]);
    long long value;
    int station = reopen_station(n, w, is_open, m, us, vs, &value);
    printf("%d %lld\n", station, value);
    return 0;
}
