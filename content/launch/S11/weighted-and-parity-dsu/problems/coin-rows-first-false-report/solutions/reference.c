#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LEVELS 16
static int parent[LEVELS][50001], members[LEVELS][50001];
static long long shift_[LEVELS][50001];
static int find_root(int k, int x, long long* total) {
    *total = 0;
    while (parent[k][x] != x) {
        *total += shift_[k][x];
        x = parent[k][x];
    }
    return x;
}
/* block b of length 2^k is d heavier than block a, place by place */
static int merge_blocks(int k, int a, int b, long long d) {
    long long pa, pb;
    int u = find_root(k, a, &pa), v = find_root(k, b, &pb);
    if (u == v) return pb - pa == d;
    long long w = pa + d - pb;
    if (members[k][u] < members[k][v]) {
        int s = u; u = v; v = s;
        w = -w;
    }
    parent[k][v] = u;
    shift_[k][v] = w;
    members[k][u] += members[k][v];
    if (k == 0) return 1;
    int half = 1 << (k - 1);
    return merge_blocks(k - 1, a, b, d) && merge_blocks(k - 1, a + half, b + half, d);
}
/* lines holds q rows kind, a, b, len, d. Returns a new string: the output lines joined by '\n'. */
char* block_reports(int n, int q, const int* lines) {
    for (int k = 0; k < LEVELS; k++)
        for (int i = 0; i <= n; i++) {
            parent[k][i] = i;
            members[k][i] = 1;
            shift_[k][i] = 0;
        }
    char* out = (char*)malloc((size_t)q * 24 + 24);
    int used = 0, bad = 0;
    for (int line = 1; line <= q; line++) {
        const int* row = lines + 5 * (line - 1);
        if (row[0] == 1) {
            int k = 0;
            while ((2 << k) <= row[3]) k++;
            int rest = row[3] - (1 << k);
            if (!(merge_blocks(k, row[1], row[2], row[4]) && merge_blocks(k, row[1] + rest, row[2] + rest, row[4]))) {
                bad = line;
                break;
            }
        } else {
            long long pa, pb;
            int u = find_root(0, row[1], &pa), v = find_root(0, row[2], &pb);
            if (u == v) used += sprintf(out + used, "%lld\n", pb - pa);
            else used += sprintf(out + used, "?\n");
        }
    }
    sprintf(out + used, "%d", bad);
    return out;
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    int* lines = (int*)calloc((size_t)q * 5, sizeof(int));
    for (int i = 0; i < q; i++) {
        int* row = lines + 5 * i;
        if (scanf("%d %d %d", &row[0], &row[1], &row[2]) != 3) return 0;
        if (row[0] == 1 && scanf("%d %d", &row[3], &row[4]) != 2) return 0;
    }
    char* out = block_reports(n, q, lines);
    puts(out);
    free(out);
    free(lines);
    return 0;
}
