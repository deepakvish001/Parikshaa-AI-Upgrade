#include <stdio.h>

static int n, half;
static long long r[20], suffix_sum[21];
static long long best_diff, best_ways;

static void record(long long diff) {
    if (best_diff < 0 || diff < best_diff) {
        best_diff = diff;
        best_ways = 1;
    } else if (diff == best_diff) {
        best_ways++;
    }
}

static long long abs_diff(long long x, long long y) { return x > y ? x - y : y - x; }

/* Players 0..i-1 are placed. size_a/sum_a and size_b/sum_b describe the two teams so far. */
static void go(int i, int size_a, long long sum_a, int size_b, long long sum_b) {
    /* Pruning: a full team takes nobody else, so every player left goes to the other team. */
    if (size_a == half) {
        record(abs_diff(sum_a, sum_b + suffix_sum[i]));
        return;
    }
    if (size_b == half) {
        record(abs_diff(sum_a + suffix_sum[i], sum_b));
        return;
    }
    go(i + 1, size_a + 1, sum_a + r[i], size_b, sum_b); /* player i joins team A */
    go(i + 1, size_a, sum_a, size_b + 1, sum_b + r[i]); /* player i joins team B */
}

/* Fills the smallest difference and the number of splits that reach it. */
void split_teams(const long long *ratings, int cnt, long long *diff, long long *ways) {
    n = cnt;
    for (int i = 0; i < n; i++) r[i] = ratings[i];
    half = n / 2;
    suffix_sum[n] = 0;
    for (int i = n - 1; i >= 0; i--) suffix_sum[i] = suffix_sum[i + 1] + r[i];
    best_diff = -1;
    best_ways = 0;
    /* The first player (index 0) is always in team A, so each split is counted once, not twice. */
    go(1, 1, r[0], 0, 0);
    *diff = best_diff;
    *ways = best_ways;
}

int main(void) {
    int cnt;
    long long ratings[20];
    if (scanf("%d", &cnt) != 1) return 0;
    for (int i = 0; i < cnt; i++)
        if (scanf("%lld", &ratings[i]) != 1) return 0;
    long long diff, ways;
    split_teams(ratings, cnt, &diff, &ways);
    printf("%lld %lld\n", diff, ways);
    return 0;
}
