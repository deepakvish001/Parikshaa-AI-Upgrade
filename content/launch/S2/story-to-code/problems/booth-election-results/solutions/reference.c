#include <stdio.h>

static long long totals[200000], row[200000];
static int won[200000];

/* Index of the biggest value. We move only on a strictly bigger value,
   so on a tie the smaller index stays the leader. */
int leader_of(const long long *a, int m) {
    int best = 0;
    for (int j = 1; j < m; j++)
        if (a[j] > a[best]) best = j;
    return best;
}

/* Add one booth: its votes go into the totals, and its leader wins one more booth. */
void add_booth(long long *totals, int *won, const long long *row, int m) {
    for (int j = 0; j < m; j++) totals[j] += row[j];
    won[leader_of(row, m)]++;
}

int main(void) {
    int b, m;
    if (scanf("%d %d", &b, &m) != 2) return 0;
    for (int i = 0; i < b; i++) {
        for (int j = 0; j < m; j++) scanf("%lld", &row[j]);
        add_booth(totals, won, row, m);
    }
    printf("%d\n", leader_of(totals, m) + 1);
    for (int j = 0; j < m; j++) {
        if (j > 0) putchar(' ');
        printf("%d", won[j]);
    }
    putchar('\n');
    return 0;
}
