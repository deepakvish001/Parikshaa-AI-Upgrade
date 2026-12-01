#include <stdio.h>
#include <stdlib.h>

static int n, m;
static int vals[16], left_copies[16], path[16], first_order[16];
static int depth = 0, have_first = 0;
static long long count_all = 0;

static void build(int balance) {
    if (depth == n) {
        count_all++;
        if (!have_first) {
            for (int i = 0; i < n; i++) first_order[i] = path[i];
            have_first = 1;
        }
        return;
    }
    for (int j = 0; j < m; j++) {
        if (left_copies[j] == 0) continue;
        int v = vals[j];
        if (balance + v < 0) continue; /* the box would be short */
        left_copies[j]--;
        path[depth++] = v;
        build(balance + v);
        depth--;
        left_copies[j]++;
    }
}

static int cmp_int(const void *a, const void *b) {
    int x = *(const int *)a, y = *(const int *)b;
    return (x > y) - (x < y);
}

/* Group equal amounts: vals in increasing order, left_copies[j] = copies of vals[j] not placed yet. */
long long count_orders(const int *a, int len, int c) {
    int s[16];
    n = len;
    for (int i = 0; i < n; i++) s[i] = a[i];
    qsort(s, n, sizeof(int), cmp_int);
    m = 0;
    for (int i = 0; i < n; i++) {
        if (i == 0 || s[i] != s[i - 1]) {
            vals[m] = s[i];
            left_copies[m] = 0;
            m++;
        }
        left_copies[m - 1]++;
    }
    build(c);
    return count_all;
}

int main(void) {
    int len, c;
    if (scanf("%d %d", &len, &c) != 2) return 0;
    int a[16];
    for (int i = 0; i < len; i++) scanf("%d", &a[i]);
    long long count = count_orders(a, len, c);
    printf("%lld\n", count);
    if (count > 0) {
        for (int i = 0; i < len; i++) printf("%d%c", first_order[i], i + 1 < len ? ' ' : '\n');
    }
    return 0;
}
