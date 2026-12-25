#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* party[0] is unused and party is changed in place. Writes the count after change i = (who[i], to[i]) to out[i]. */
void friendly_roads(int n, int* party, int m, const int* a, const int* b, int q, const int* who, const int* to, int* out) {
    int* start = (int*)calloc(n + 2, sizeof(int));
    int* fill = (int*)calloc(n + 1, sizeof(int));
    int* near = (int*)malloc(2 * m * sizeof(int));
    for (int i = 0; i < m; i++) start[a[i] + 1]++, start[b[i] + 1]++;
    for (int v = 0; v <= n; v++) start[v + 1] += start[v];
    for (int v = 0; v <= n; v++) fill[v] = start[v];
    for (int i = 0; i < m; i++) near[fill[a[i]]++] = b[i], near[fill[b[i]]++] = a[i];
    int limit = 1;
    while ((limit + 1) * (limit + 1) <= m) limit++;
    int** table = (int**)calloc(n + 1, sizeof(int*));
    int* bstart = (int*)calloc(n + 2, sizeof(int));
    int* bfill = (int*)calloc(n + 1, sizeof(int));
    int* bigs = (int*)malloc(2 * m * sizeof(int));
    for (int v = 1; v <= n; v++) {
        if (start[v + 1] - start[v] <= limit) continue;
        table[v] = (int*)calloc(51, sizeof(int));
        for (int e = start[v]; e < start[v + 1]; e++) {
            table[v][party[near[e]]]++;
            bstart[near[e] + 1]++;
        }
    }
    for (int v = 0; v <= n; v++) bstart[v + 1] += bstart[v];
    for (int v = 0; v <= n; v++) bfill[v] = bstart[v];
    for (int v = 1; v <= n; v++)
        if (table[v])
            for (int e = start[v]; e < start[v + 1]; e++) bigs[bfill[near[e]]++] = v;
    int same = 0;
    for (int i = 0; i < m; i++) same += party[a[i]] == party[b[i]];
    for (int i = 0; i < q; i++) {
        int v = who[i], p = to[i], old = party[v], gain = 0;
        if (table[v]) {
            gain = table[v][p] - table[v][old];
        } else {
            for (int e = start[v]; e < start[v + 1]; e++) gain += (party[near[e]] == p) - (party[near[e]] == old);
        }
        same += gain;
        party[v] = p;
        for (int e = bstart[v]; e < bstart[v + 1]; e++) {
            table[bigs[e]][old]--;
            table[bigs[e]][p]++;
        }
        out[i] = same;
    }
    for (int v = 0; v <= n; v++) free(table[v]);
    free(table); free(start); free(fill); free(near); free(bstart); free(bfill); free(bigs);
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* party = (int*)calloc(n + 1, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &party[i]);
    int* a = (int*)malloc(m * sizeof(int));
    int* b = (int*)malloc(m * sizeof(int));
    int* who = (int*)malloc(q * sizeof(int));
    int* to = (int*)malloc(q * sizeof(int));
    int* out = (int*)calloc(q, sizeof(int));
    for (int i = 0; i < m; i++) scanf("%d %d", &a[i], &b[i]);
    for (int i = 0; i < q; i++) scanf("%d %d", &who[i], &to[i]);
    friendly_roads(n, party, m, a, b, q, who, to, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    free(party); free(a); free(b); free(who); free(to); free(out);
    return 0;
}
