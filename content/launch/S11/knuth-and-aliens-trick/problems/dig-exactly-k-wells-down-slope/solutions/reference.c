#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long slopev[50005], basev[50005], runsv[50005], startv[50005];

long long floor_divide(long long a, long long b) {
    return a >= 0 ? a / b : -((-a + b - 1) / b);
}

void solve_fee(int n, const int* x, const int* w, const int* d, long long fee, long long* out_cost, long long* out_runs) {
    int head = 0, tail = 0;
    long long cost = 0, runs = 0, hoses = 0, moment = 0;
    for (int j = 0; j < n; j++) {
        long long here = x[j];
        long long high = cost + d[j] + fee + here * hoses - moment;
        long long more = runs + 1, begin = 0;
        while (tail > head) {
            long long gap = here - slopev[tail - 1], diff = high - basev[tail - 1];
            begin = more < runsv[tail - 1] ? floor_divide(diff + gap - 1, gap) : floor_divide(diff, gap) + 1;
            if (begin > startv[tail - 1]) break;
            tail--;
            begin = 0;
        }
        slopev[tail] = here;
        basev[tail] = high;
        runsv[tail] = more;
        startv[tail] = begin;
        tail++;
        hoses += w[j];
        moment += w[j] * here;
        while (head + 1 < tail && startv[head + 1] <= hoses) head++;
        cost = basev[head] - slopev[head] * hoses + moment;
        runs = runsv[head];
    }
    *out_cost = cost;
    *out_runs = runs;
}

/* x, w, d are indexed from 0. Returns the smallest total cost. */
long long cheapest_wells(int n, int k, const int* x, const int* w, const int* d) {
    long long low = -2000000000LL, high = 60000000000LL, cost, runs;
    while (low < high) {
        long long mid = low + (high - low) / 2;
        solve_fee(n, x, w, d, mid, &cost, &runs);
        if (runs <= k) high = mid;
        else low = mid + 1;
    }
    solve_fee(n, x, w, d, low, &cost, &runs);
    return cost - low * k;
}

int main(void) {
    int n, k;
    static int x[50005], w[50005], d[50005];
    if (scanf("%d %d", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d %d %d", &x[i], &w[i], &d[i]);
    printf("%lld\n", cheapest_wells(n, k, x, w, d));
    return 0;
}
