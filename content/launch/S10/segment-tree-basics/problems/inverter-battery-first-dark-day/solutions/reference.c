#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long total[70000], low[70000];

static void pull(int v) {
    int a = 2 * v, b = a + 1;
    total[v] = total[a] + total[b];
    low[v] = low[a] < total[a] + low[b] ? low[a] : total[a] + low[b];
}
/* events: q rows of {type, a, b}. Writes the type 2 answers into out and returns how many. */
int dark_days(int n, const int* change, int q, const int* events, int* out) {
    int size = 1, count = 0;
    while (size < n) size *= 2;
    for (int v = 0; v < 2 * size; v++) total[v] = low[v] = 0;
    for (int i = 0; i < n; i++) total[size + i] = low[size + i] = change[i];
    for (int v = size - 1; v > 0; v--) pull(v);
    for (int t = 0; t < q; t++) {
        const int* e = events + 3 * t;
        if (e[0] == 1) {
            int v = size + e[1] - 1;
            total[v] = low[v] = e[2];
            for (v /= 2; v > 0; v /= 2) pull(v);
            continue;
        }
        long long charge = e[2];
        int v = size + e[1] - 1, found = -1;
        while (1) {
            if (charge + low[v] < 0) {
                while (v < size) {
                    v *= 2;
                    if (charge + low[v] >= 0) {
                        charge += total[v];
                        v++;
                    }
                }
                found = v - size + 1;
                break;
            }
            charge += total[v];
            while (v % 2 == 1) v /= 2;
            if (v == 0) break;
            v++;
        }
        out[count++] = found;
    }
    return count;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* change = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &change[i]);
    int* events = (int*)malloc(3 * q * sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &events[i]);
    int* out = (int*)malloc(q * sizeof(int));
    int count = dark_days(n, change, q, events, out);
    for (int i = 0; i < count; i++) printf("%d\n", out[i]);
    return 0;
}
