#include <stdio.h>

static int r, c;
static int masks[30][1 << 10], mask_count[30], rest[31];

static int bits_of(int x) {
    int b = 0;
    while (x) {
        b += x & 1;
        x >>= 1;
    }
    return b;
}

/* Counts the ways to seat left more students in rows i, i+1, ..., when row i-1 holds pattern prev. */
long long count_rows(int i, int prev, int left) {
    long long total = 0;
    int k;
    /* Base case: every student has a seat; the rows from i on stay empty. */
    if (left == 0) return 1;
    /* Capacity prune: even the fullest rows from i to the end cannot seat everyone left. */
    if (left > rest[i]) return 0;
    for (k = 0; k < mask_count[i]; k++) {
        int row = masks[i][k], need = bits_of(row);
        if (need > left) continue;
        /* No student diagonally behind a student of the row in front. */
        if (((row << 1) & prev) || ((row >> 1) & prev)) continue;
        total += count_rows(i + 1, row, left - need);
    }
    return total;
}

long long count_seatings(char hall[][12], int m) {
    int i, j, row;
    for (i = 0; i < r; i++) {
        int broken = 0;
        for (j = 0; j < c; j++)
            if (hall[i][j] == '#') broken |= 1 << j;
        mask_count[i] = 0;
        /* Good rows: no two students side by side, nobody on a broken seat. */
        for (row = 0; row < (1 << c); row++)
            if ((row & (row >> 1)) == 0 && (row & broken) == 0) masks[i][mask_count[i]++] = row;
    }
    rest[r] = 0;
    for (i = r - 1; i >= 0; i--) {
        int best = 0;
        for (j = 0; j < mask_count[i]; j++)
            if (bits_of(masks[i][j]) > best) best = bits_of(masks[i][j]);
        rest[i] = rest[i + 1] + best;
    }
    return count_rows(0, 0, m);
}

int main(void) {
    int t, m, i;
    static char hall[30][12];
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%d %d %d", &r, &c, &m);
        for (i = 0; i < r; i++) scanf("%11s", hall[i]);
        printf("%lld\n", count_seatings(hall, m));
    }
    return 0;
}
