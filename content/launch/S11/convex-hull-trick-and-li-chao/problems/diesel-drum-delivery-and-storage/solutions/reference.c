#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* The four arrays are indexed from 0. Returns the smallest total cost. */
long long diesel_bill(int n, const long long* need, const long long* price, const long long* fee, const long long* keep) {
    long long* total = malloc(n * sizeof(long long));
    long long* slope = calloc(4 * n, sizeof(long long));
    long long* base = calloc(4 * n, sizeof(long long));
    char* used = calloc(4 * n, 1);
    long long litres = 0;
    for (int i = 0; i < n; i++) total[i] = litres += need[i];
    long long dp = 0, kept = 0, weighted = 0, before = 0;
    for (int i = 0; i < n; i++) {
        long long m = price[i] - kept;
        long long c = dp + fee[i] - m * before - weighted;
        int node = 1, lo = 0, hi = n - 1;
        while (1) {
            if (!used[node]) {
                used[node] = 1;
                slope[node] = m;
                base[node] = c;
                break;
            }
            int mid = (lo + hi) / 2;
            if (m * total[mid] + c < slope[node] * total[mid] + base[node]) {
                long long t = m;
                m = slope[node];
                slope[node] = t;
                t = c;
                c = base[node];
                base[node] = t;
            }
            if (lo == hi) break;
            if (m * total[lo] + c < slope[node] * total[lo] + base[node]) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        weighted += need[i] * kept;
        before = total[i];
        node = 1;
        lo = 0;
        hi = n - 1;
        long long best = 0;
        int found = 0;
        while (used[node]) {
            long long value = slope[node] * before + base[node];
            if (!found || value < best) best = value;
            found = 1;
            if (lo == hi) break;
            int mid = (lo + hi) / 2;
            if (i <= mid) {
                node = 2 * node;
                hi = mid;
            } else {
                node = 2 * node + 1;
                lo = mid + 1;
            }
        }
        long long cost = best + weighted;
        if (need[i] != 0 || cost < dp) dp = cost;
        kept += keep[i];
    }
    free(total);
    free(slope);
    free(base);
    free(used);
    return dp;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* need = malloc(n * sizeof(long long));
    long long* price = malloc(n * sizeof(long long));
    long long* fee = malloc(n * sizeof(long long));
    long long* keep = malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld %lld %lld", &need[i], &price[i], &fee[i], &keep[i]);
    printf("%lld\n", diesel_bill(n, need, price, fee, keep));
    free(need);
    free(price);
    free(fee);
    free(keep);
    return 0;
}
