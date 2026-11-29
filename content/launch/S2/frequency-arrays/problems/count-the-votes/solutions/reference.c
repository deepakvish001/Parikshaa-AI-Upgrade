#include <stdio.h>

static int votes[100000];
static int cnt[1001];

/* Fill cnt[1..m] with the votes of each candidate. Box 0 is never used. */
void count_votes(const int *votes, int n, int m, int *cnt) {
    for (int c = 0; c <= m; c++) cnt[c] = 0;
    for (int i = 0; i < n; i++) {
        int v = votes[i];
        cnt[v]++;
    }
}

int main(void) {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &votes[i]);
    count_votes(votes, n, m, cnt);
    for (int c = 1; c <= m; c++) {
        if (c > 1) putchar(' ');
        printf("%d", cnt[c]);
    }
    putchar('\n');
    return 0;
}
