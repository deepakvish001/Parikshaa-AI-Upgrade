#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int root_of(int* parent, int x) {
    while (parent[x] != x) x = parent[x] = parent[parent[x]];
    return x;
}

static int* table[20];

static int highest(int from, int to) {
    int level = 31 - __builtin_clz(to - from);
    int a = table[level][from], b = table[level][to - (1 << level)];
    return a > b ? a : b;
}

/* dye[i] is for loom i; joins holds m pairs; questions holds q pairs u c. Writes q numbers into out. */
void first_join(int n, int m, int q, const int* dye, const int* joins, const int* questions, int* out) {
    const int never = 1000000000;
    int* parent = malloc((n + 1) * sizeof(int));
    int* tail = malloc((n + 1) * sizeof(int));
    int* after = calloc(n + 1, sizeof(int));
    int* seam = malloc((n + 1) * sizeof(int));
    for (int i = 0; i <= n; i++) {
        parent[i] = tail[i] = i;
        seam[i] = never;
    }
    for (int i = 0; i < m; i++) {
        int a = root_of(parent, joins[2 * i]), b = root_of(parent, joins[2 * i + 1]);
        if (a != b) {
            parent[b] = a;
            after[tail[a]] = b;
            seam[tail[a]] = i + 1;
            tail[a] = tail[b];
        }
    }
    int* place = malloc((n + 1) * sizeof(int));
    int* line = malloc(n * sizeof(int));
    int used = 0;
    for (int r = 1; r <= n; r++) {
        if (parent[r] != r) continue;
        for (int w = r; w; w = after[w]) {
            place[w] = used;
            line[used++] = w;
        }
    }
    table[0] = malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) table[0][i] = seam[line[i]];
    for (int k = 1; (1 << k) <= n; k++) {
        table[k] = malloc(n * sizeof(int));
        for (int i = 0; i + (1 << k) <= n; i++) {
            int a = table[k - 1][i], b = table[k - 1][i + (1 << (k - 1))];
            table[k][i] = a > b ? a : b;
        }
    }
    int* start = calloc(n + 2, sizeof(int));
    int* fill = malloc((n + 2) * sizeof(int));
    int* spots = malloc(n * sizeof(int));
    for (int i = 1; i <= n; i++) start[dye[i] + 1]++;
    for (int c = 1; c <= n + 1; c++) start[c] += start[c - 1];
    memcpy(fill, start, (n + 2) * sizeof(int));
    for (int i = 0; i < n; i++) spots[fill[dye[line[i]]]++] = i;
    for (int i = 0; i < q; i++) {
        int here = place[questions[2 * i]], c = questions[2 * i + 1];
        int k = start[c], end = start[c + 1];
        while (k < end) {
            int mid = (k + end) / 2;
            if (spots[mid] < here) k = mid + 1;
            else end = mid;
        }
        int best = never;
        if (k < start[c + 1]) best = spots[k] == here ? 0 : highest(here, spots[k]);
        if (k > start[c] && best != 0) {
            int other = highest(spots[k - 1], here);
            if (other < best) best = other;
        }
        out[i] = best < never ? best : -1;
    }
}

int main(void) {
    int n, m, q;
    if (scanf("%d %d %d", &n, &m, &q) != 3) return 0;
    int* dye = calloc(n + 1, sizeof(int));
    int* joins = malloc((2 * m + 1) * sizeof(int));
    int* questions = malloc(2 * q * sizeof(int));
    int* out = calloc(q, sizeof(int));
    for (int i = 1; i <= n; i++) scanf("%d", &dye[i]);
    for (int i = 0; i < 2 * m; i++) scanf("%d", &joins[i]);
    for (int i = 0; i < 2 * q; i++) scanf("%d", &questions[i]);
    first_join(n, m, q, dye, joins, questions, out);
    for (int i = 0; i < q; i++) printf("%d\n", out[i]);
    return 0;
}
