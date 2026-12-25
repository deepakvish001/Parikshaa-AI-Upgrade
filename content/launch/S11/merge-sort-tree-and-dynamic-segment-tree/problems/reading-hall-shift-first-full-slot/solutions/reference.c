#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total[1 << 17], best[1 << 17];

static void pull(int v) {
    total[v] = total[2 * v] + total[2 * v + 1];
    long long through = total[2 * v] + best[2 * v + 1];
    best[v] = best[2 * v] > through ? best[2 * v] : through;
}

/* events[k] is {1, i, v} or {2, l, c}. Writes the answers of type 2 events into out, returns how many. */
int first_full_slot(int n, const int* change, int q, int (*events)[3], int* out) {
    int size = 1, m = 0;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++) total[v] = best[v] = 0;
    for (int i = 0; i < n; i++) total[size + i] = best[size + i] = change[i];
    for (int v = size - 1; v > 0; v--) pull(v);
    for (int k = 0; k < q; k++) {
        int* e = events[k];
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            total[v] = best[v] = e[2];
            for (v /= 2; v; v /= 2) pull(v);
            continue;
        }
        int node = e[1] - 1 + size, answer = -1;
        long long acc = 0, c = e[2];
        while (1) {
            while (node % 2 == 0) node /= 2;
            if (acc + best[node] >= c) {
                while (node < size) {
                    node *= 2;
                    if (acc + best[node] < c) {
                        acc += total[node];
                        node++;
                    }
                }
                answer = node - size + 1;
                break;
            }
            acc += total[node];
            node++;
            if ((node & (node - 1)) == 0) break;
        }
        out[m++] = answer;
    }
    return m;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* change = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &change[i]);
    int (*events)[3] = malloc(q * sizeof *events);
    for (int k = 0; k < q; k++) scanf("%d %d %d", &events[k][0], &events[k][1], &events[k][2]);
    int* out = malloc(q * sizeof(int));
    int m = first_full_slot(n, change, q, events, out);
    for (int i = 0; i < m; i++) printf("%d\n", out[i]);
    return 0;
}
