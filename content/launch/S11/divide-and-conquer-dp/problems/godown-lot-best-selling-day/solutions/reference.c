#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void solve_days(const long long* price, const long long* rent, int* day, int lo, int hi, int first, int last) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, pick = -1;
    long long best = 0;
    for (int j = mid > first ? mid : first; j <= last; j++) {
        long long value = price[j] - rent[j - mid];
        if (pick < 0 || value > best) { best = value; pick = j; }
    }
    day[mid] = pick + 1;
    solve_days(price, rent, day, lo, mid - 1, first, pick);
    solve_days(price, rent, day, mid + 1, hi, pick, last);
}

/* price[0..n-1], fee[0..n-2]. Write the 1-based selling day of each arrival day into day. */
void best_days(int n, const long long* price, const long long* fee, int* day) {
    long long* rent = (long long*)calloc(n, sizeof(long long));
    for (int d = 1; d < n; d++) rent[d] = rent[d - 1] + fee[d - 1];
    solve_days(price, rent, day, 0, n - 1, 0, n - 1);
    free(rent);
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* price = (long long*)malloc(n * sizeof(long long));
    long long* fee = (long long*)malloc(n * sizeof(long long));
    int* day = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    for (int i = 0; i < n - 1; i++) scanf("%lld", &fee[i]);
    best_days(n, price, fee, day);
    for (int i = 0; i < n; i++) printf("%d%c", day[i], i + 1 < n ? ' ' : '\n');
    return 0;
}
