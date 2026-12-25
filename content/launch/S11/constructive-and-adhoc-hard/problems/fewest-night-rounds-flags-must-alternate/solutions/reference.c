#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int find_root(int* up, int x) {
    while (up[x] != x) x = up[x] = up[up[x]];
    return x;
}

/* Fill start, first and ids; round r uses ids[first[r] .. first[r+1]-1]. Return the number of rounds. */
int night_rounds(int n, int m, const int* u, const int* v, const char* colour, int* start, int* first, int* ids) {
    int* count_red = (int*)calloc(n + 1, sizeof(int));
    int* count_white = (int*)calloc(n + 1, sizeof(int));
    for (int e = 0; e < m; e++) {
        int* side = colour[e] == 'R' ? count_red : count_white;
        side[u[e]]++;
        side[v[e]]++;
    }
    int* at = (int*)calloc(n + 2, sizeof(int));
    for (int x = 1; x <= n; x++) at[x + 1] = at[x] + (count_red[x] > count_white[x] ? count_red[x] : count_white[x]);
    int slots = at[n + 1];
    int* row_red = (int*)malloc(slots * sizeof(int));
    int* row_white = (int*)malloc(slots * sizeof(int));
    for (int i = 0; i < slots; i++) row_red[i] = row_white[i] = -1;
    memset(count_red, 0, (n + 1) * sizeof(int));
    memset(count_white, 0, (n + 1) * sizeof(int));
    int* end = (int*)malloc(2 * m * sizeof(int));
    int* up = (int*)malloc(m * sizeof(int));
    char* open = (char*)calloc(m, 1);
    for (int e = 0; e < m; e++) {
        int red = colour[e] == 'R';
        int* count = red ? count_red : count_white;
        int* row = red ? row_red : row_white;
        row[at[u[e]] + count[u[e]]++] = 2 * e;
        row[at[v[e]] + count[v[e]]++] = 2 * e + 1;
        end[2 * e] = u[e];
        end[2 * e + 1] = v[e];
        up[e] = e;
    }
    for (int i = 0; i < slots; i++) {
        if (row_red[i] < 0 || row_white[i] < 0) continue;
        int a = find_root(up, row_red[i] >> 1), b = find_root(up, row_white[i] >> 1);
        if (a != b) up[a] = b;
    }
    for (int i = 0; i < slots; i++)
        if (row_red[i] < 0 || row_white[i] < 0) open[find_root(up, (row_red[i] > row_white[i] ? row_red[i] : row_white[i]) >> 1)] = 1;
    int* mate = (int*)malloc(2 * m * sizeof(int));
    for (int h = 0; h < 2 * m; h++) mate[h] = -1;
    for (int x = 1; x <= n; x++) {
        int base = at[x];
        for (int i = base + 1; i < at[x + 1]; i++) {
            int a = find_root(up, (row_red[base] > row_white[base] ? row_red[base] : row_white[base]) >> 1);
            int b = find_root(up, (row_red[i] > row_white[i] ? row_red[i] : row_white[i]) >> 1);
            if (a != b && !(open[a] && open[b])) {
                int keep = row_white[base];
                row_white[base] = row_white[i];
                row_white[i] = keep;
                up[a] = b;
                open[b] |= open[a];
            }
        }
        for (int i = base; i < at[x + 1]; i++)
            if (row_red[i] >= 0 && row_white[i] >= 0) mate[row_red[i]] = row_white[i], mate[row_white[i]] = row_red[i];
    }
    char* done = (char*)calloc(m, 1);
    int rounds = 0, used = 0;
    first[0] = 0;
    for (int pass = 0; pass < 2; pass++) {
        for (int s = 0; s < 2 * m; s++) {
            int h = s;
            if (pass == 0 ? mate[h] >= 0 : h % 2 != 0) continue;
            if (done[h >> 1]) continue;
            start[rounds] = end[h];
            while (h >= 0 && !done[h >> 1]) {
                done[h >> 1] = 1;
                ids[used++] = (h >> 1) + 1;
                h = mate[h ^ 1];
            }
            first[++rounds] = used;
        }
    }
    free(count_red), free(count_white), free(at), free(row_red), free(row_white);
    free(end), free(up), free(open), free(mate), free(done);
    return rounds;
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    int* u = (int*)malloc(m * sizeof(int));
    int* v = (int*)malloc(m * sizeof(int));
    char* colour = (char*)malloc(m);
    for (int e = 0; e < m; e++) scanf("%d %d %c", &u[e], &v[e], &colour[e]);
    int* start = (int*)malloc(m * sizeof(int));
    int* first = (int*)malloc((m + 1) * sizeof(int));
    int* ids = (int*)malloc(m * sizeof(int));
    int rounds = night_rounds(n, m, u, v, colour, start, first, ids);
    printf("%d\n", rounds);
    for (int r = 0; r < rounds; r++) {
        printf("%d %d", start[r], first[r + 1] - first[r]);
        for (int i = first[r]; i < first[r + 1]; i++) printf(" %d", ids[i]);
        printf("\n");
    }
    free(u), free(v), free(colour), free(start), free(first), free(ids);
    return 0;
}
