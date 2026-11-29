#include <stdio.h>

static long long totals[200000], row[200000];
static int won[200000];

/* Return the index of the biggest of a[0..m-1]. On a tie, the smaller index wins. */
int leader_of(const long long *a, int m) {
    /* TODO: your code here */
    return 0;
}

/* Add one booth: add row[j] to totals[j] for every candidate j,
   and give one more booth to the leader of row (use leader_of). */
void add_booth(long long *totals, int *won, const long long *row, int m) {
    /* TODO: your code here */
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
