#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int parent_of[30005], value_of[30005], group_size[30005];

static int root_of(int x) {
    if (parent_of[x] == x) return x;
    int r = root_of(parent_of[x]);
    if (parent_of[x] != r) {
        value_of[x] ^= value_of[parent_of[x]];
        parent_of[x] = r;
    }
    return r;
}

/* rods holds m triples u v w. Writes one count per request into out. */
void closed_frames(int n, int m, const int* rods, int q, const int* asks, int* out) {
    for (int i = 0; i <= n; i++) parent_of[i] = i, value_of[i] = 0, group_size[i] = 1;
    int basis[30] = {0};
    int rank = 0, cycles = 0;
    for (int i = 0; i < m; i++) {
        int u = rods[3 * i], v = rods[3 * i + 1];
        int a = root_of(u), b = root_of(v);
        int mix = value_of[u] ^ value_of[v] ^ rods[3 * i + 2];
        if (a != b) {
            if (group_size[a] > group_size[b]) {
                int t = a;
                a = b;
                b = t;
            }
            parent_of[a] = b;
            value_of[a] = mix;
            group_size[b] += group_size[a];
            continue;
        }
        cycles++;
        while (mix) {
            int top = 31 - __builtin_clz(mix);
            if (!basis[top]) {
                basis[top] = mix;
                rank++;
                break;
            }
            mix ^= basis[top];
        }
    }
    long long ways = 1;
    for (int i = 0; i < cycles - rank; i++) ways = ways * 2 % 1000000007;
    for (int k = 0; k < q; k++) {
        int t = asks[k];
        while (t) {
            int top = 31 - __builtin_clz(t);
            if (!basis[top]) break;
            t ^= basis[top];
        }
        out[k] = t ? 0 : (int)ways;
    }
}

int main(void) {
    static int rods[90000], asks[10000], out[10000];
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    for (int i = 0; i < 3 * m; i++) scanf("%d", &rods[i]);
    for (int i = 0; i < q; i++) scanf("%d", &asks[i]);
    closed_frames(n, m, rods, q, asks, out);
    for (int i = 0; i < q; i++) printf("%d ", out[i]);
    printf("\n");
    return 0;
}
