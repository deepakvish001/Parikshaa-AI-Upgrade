#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define NONE 1000000000000000000LL

static long long out_table[40][40], in_table[40][40];

static int falling(const void* p, const void* q) {
    int x = *(const int*)p, y = *(const int*)q;
    return (x < y) - (x > y);
}

/* add one item with this remainder and cost to the table of (number of items, remainder) */
static void add_item(long long table[40][40], int m, int residue, long long cost) {
    for (int c = m - 1; c > 0; c--) {
        for (int r = 0; r < m; r++) {
            long long before = table[c - 1][r >= residue ? r - residue : r - residue + m];
            if (before < NONE && before + cost < table[c][r]) table[c][r] = before + cost;
        }
    }
}

/* Returns 1 and writes the largest total of k cards with the remainder r, or returns 0. */
int best_total(int n, int* a, int k, int m, int r, long long* answer) {
    int kept[40] = {0};
    long long total = 0, best = NONE;
    qsort(a, n, sizeof(int), falling);
    for (int c = 0; c < m; c++) {
        for (int x = 0; x < m; x++) out_table[c][x] = in_table[c][x] = NONE;
    }
    out_table[0][0] = in_table[0][0] = 0;
    for (int i = k - 1; i >= 0; i--) {
        total += a[i];
        int rest = ((a[i] % m) + m) % m;
        if (kept[rest] < m - 1) {
            kept[rest]++;
            add_item(out_table, m, rest, a[i]);
        }
    }
    for (int x = 0; x < m; x++) kept[x] = 0;
    for (int i = k; i < n; i++) {
        int rest = ((a[i] % m) + m) % m;
        if (kept[rest] < m - 1) {
            kept[rest]++;
            add_item(in_table, m, rest, -(long long)a[i]);
        }
    }
    for (int c = 0; c < m; c++) {
        for (int x = 0; x < m; x++) {
            int back = (int)((((r - total + x) % m) + m) % m);
            long long lost = out_table[c][x], won = in_table[c][back];
            if (lost < NONE && won < NONE && lost + won < best) best = lost + won;
        }
    }
    if (best == NONE) return 0;
    *answer = total - best;
    return 1;
}

int main(void) {
    int n, k, m, r;
    if (scanf("%d %d %d %d", &n, &k, &m, &r) != 4) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    long long answer = 0;
    if (best_total(n, a, k, m, r, &answer)) printf("%lld\n", answer);
    else printf("IMPOSSIBLE\n");
    free(a);
    return 0;
}
