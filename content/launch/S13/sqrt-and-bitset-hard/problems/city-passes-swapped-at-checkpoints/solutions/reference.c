#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* gates[i] = {a, b, c} of checkpoint i + 1. An event is {1, i, a, b, c} or {2, l, r, x, 0}.
   For event j of type 2, write the last pass to pass_out[j] and the stops to stops_out[j]. */
void pass_trips(int n, int k, int (*gates)[3], int q, int (*events)[5], int* pass_out, int* stops_out) {
    enum { SIZE = 128, UNIT = 1024 };
    int blocks = n / SIZE + 1;
    int* table = (int*)malloc((size_t)blocks * (k + 1) * sizeof(int));
    char* ready = (char*)calloc(blocks, 1);
    for (int j = 0; j < q; j++) {
        int* e = events[j];
        if (e[0] == 1) {
            int* g = gates[e[1] - 1];
            g[0] = e[2];
            g[1] = e[3];
            g[2] = e[4];
            ready[(e[1] - 1) / SIZE] = 0;
            continue;
        }
        int i = e[1] - 1, r = e[2], x = e[3], stops = 0;
        while (i < r) {
            if (i % SIZE == 0 && i + SIZE <= r) {
                int block = i / SIZE;
                int* t = table + (size_t)block * (k + 1);
                if (!ready[block]) {
                    for (int p = 0; p <= k; p++) t[p] = p;
                    for (int y = i + SIZE - 1; y >= i; y--) {
                        int value = t[gates[y][2]] + UNIT;
                        int to = gates[y][1];
                        for (int p = gates[y][0]; p <= to; p++) t[p] = value;
                    }
                    ready[block] = 1;
                }
                int value = t[x];
                x = value % UNIT;
                stops += value / UNIT;
                i += SIZE;
                continue;
            }
            if (gates[i][0] <= x && x <= gates[i][1]) {
                stops++;
                x = gates[i][2];
            }
            i++;
        }
        pass_out[j] = x;
        stops_out[j] = stops;
    }
    free(table);
    free(ready);
}

int main(void) {
    int n, k, q;
    if (scanf("%d %d %d", &n, &k, &q) != 3) return 0;
    int (*gates)[3] = malloc(n * sizeof(*gates));
    int (*events)[5] = malloc(q * sizeof(*events));
    int* pass_out = (int*)calloc(q, sizeof(int));
    int* stops_out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < n; i++) {
        if (scanf("%d %d %d", &gates[i][0], &gates[i][1], &gates[i][2]) != 3) return 0;
    }
    for (int j = 0; j < q; j++) {
        int* e = events[j];
        if (scanf("%d %d %d %d", &e[0], &e[1], &e[2], &e[3]) != 4) return 0;
        e[4] = 0;
        if (e[0] == 1 && scanf("%d", &e[4]) != 1) return 0;
    }
    pass_trips(n, k, gates, q, events, pass_out, stops_out);
    for (int j = 0; j < q; j++) {
        if (events[j][0] == 2) printf("%d %d\n", pass_out[j], stops_out[j]);
    }
    free(gates); free(events); free(pass_out); free(stops_out);
    return 0;
}
