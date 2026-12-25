#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* demands holds q triples r, c, f. Writes one number per demand into out, -1 for a rejected one. */
void redye(int n, int m, int q, const int* demands, int* out) {
    int size = n + m;
    int* parent = malloc(size * sizeof(int));
    int* flip = calloc(size, sizeof(int));
    int* zero = malloc(size * sizeof(int));
    int* one = calloc(size, sizeof(int));
    for (int i = 0; i < size; i++) {
        parent[i] = i;
        zero[i] = 1;
    }
    int total = 0;
    for (int i = 0; i < q; i++) {
        int u = demands[3 * i] - 1, v = n + demands[3 * i + 1] - 1, a = 0, b = 0;
        while (parent[u] != u) { a ^= flip[u]; u = parent[u]; }
        while (parent[v] != v) { b ^= flip[v]; v = parent[v]; }
        int d = a ^ b ^ demands[3 * i + 2];
        if (u == v) {
            if (d) {
                out[i] = -1;
                continue;
            }
        } else {
            if (zero[u] + one[u] < zero[v] + one[v]) {
                int t = u;
                u = v;
                v = t;
            }
            total -= (zero[u] < one[u] ? zero[u] : one[u]) + (zero[v] < one[v] ? zero[v] : one[v]);
            parent[v] = u;
            flip[v] = d;
            zero[u] += d ? one[v] : zero[v];
            one[u] += d ? zero[v] : one[v];
            total += zero[u] < one[u] ? zero[u] : one[u];
        }
        out[i] = total;
    }
    free(parent);
    free(flip);
    free(zero);
    free(one);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* demands = malloc(3 * q * sizeof(int));
    int* out = calloc(q, sizeof(int));
    for (int i = 0; i < 3 * q; i++) scanf("%d", &demands[i]);
    redye(n, m, q, demands, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
