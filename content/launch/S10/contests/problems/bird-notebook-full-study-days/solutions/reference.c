#include <limits.h>
#define HALF (1 << 17)
static long long top_[2 * HALF], extra_[2 * HALF];

static void add_range(int v, int lo, int hi, int l, int r, long long value) {
    if (r <= lo || hi <= l) return;
    if (l <= lo && hi <= r) {
        top_[v] += value;
        extra_[v] += value;
        return;
    }
    int mid = (lo + hi) / 2;
    add_range(2 * v, lo, mid, l, r, value);
    add_range(2 * v + 1, mid, hi, l, r, value);
    top_[v] = (top_[2 * v] > top_[2 * v + 1] ? top_[2 * v] : top_[2 * v + 1]) + extra_[v];
}

static long long highest(int v, int lo, int hi, int l, int r) {
    if (r <= lo || hi <= l) return LLONG_MIN / 4;
    if (l <= lo && hi <= r) return top_[v];
    int mid = (lo + hi) / 2;
    long long a = highest(2 * v, lo, mid, l, r), b = highest(2 * v + 1, mid, hi, l, r);
    return (a > b ? a : b) + extra_[v];
}

static void place(int at, long long value) {
    int x = HALF + at;
    top_[x] = value;
    for (x >>= 1; x; x >>= 1) top_[x] = (top_[2 * x] > top_[2 * x + 1] ? top_[2 * x] : top_[2 * x + 1]) + extra_[x];
}
/* need[s] and worth[s] for kinds s from 1 to m; seen[0..n-1]. Write the score and the days. */
void best_days(int n, int m, int L, long long C, const int* need, const long long* worth, const int* seen, long long* score, long long* days) {
    const long long scale = 1 << 18;
    for (int x = 0; x < 2 * HALF; x++) top_[x] = LLONG_MIN / 4, extra_[x] = 0;
    int* total = (int*)calloc(m + 1, sizeof(int));
    int* start = (int*)calloc(m + 2, sizeof(int));
    int* filled = (int*)calloc(m + 1, sizeof(int));
    int* places = (int*)calloc(n + m + 2, sizeof(int));
    for (int i = 0; i < n; i++) total[seen[i]]++;
    for (int s = 1; s <= m; s++) {
        start[s + 1] = start[s] + total[s] + 1;
        filled[s] = 1;
    }
    long long best = 0;
    for (int i = 1; i <= n; i++) {
        int s = seen[i - 1];
        place(i - 1, best - C * scale - 1);
        int* at = places + start[s];
        at[filled[s]++] = i;
        int have = filled[s] - 2, k = need[s];
        if (k <= have + 1) add_range(1, 0, HALF, at[have + 1 - k], at[have + 2 - k], worth[s] * scale);
        if (k <= have) add_range(1, 0, HALF, at[have - k], at[have + 1 - k], -worth[s] * scale);
        best = highest(1, 0, HALF, i > L ? i - L : 0, i);
    }
    *score = (best + scale - 1) >> 18;
    *days = *score * scale - best;
}

int main(void) {
    int n, m, L;
    long long C;
    if (scanf("%d %d %d %lld", &n, &m, &L, &C) != 4) return 0;
    int* need = (int*)calloc(m + 1, sizeof(int));
    long long* worth = (long long*)calloc(m + 1, sizeof(long long));
    int* seen = (int*)calloc(n, sizeof(int));
    for (int s = 1; s <= m; s++) scanf("%d", &need[s]);
    for (int s = 1; s <= m; s++) scanf("%lld", &worth[s]);
    for (int i = 0; i < n; i++) scanf("%d", &seen[i]);
    long long score, days;
    best_days(n, m, L, C, need, worth, seen, &score, &days);
    printf("%lld %lld\n", score, days);
    return 0;
}
