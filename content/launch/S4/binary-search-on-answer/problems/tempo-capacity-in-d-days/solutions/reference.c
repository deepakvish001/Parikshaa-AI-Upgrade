#include <stdio.h>

static int w[50000];

/* Load parcels in order; when the next one does not fit, the tempo leaves and a new day starts.
   cap >= max(w), so every parcel fits on an empty tempo. */
static int days_at(int n, int cap) {
    int days = 1, load = 0;
    for (int i = 0; i < n; i++) {
        if (load + w[i] > cap) {
            days++;
            load = w[i];
        } else {
            load += w[i];
        }
    }
    return days;
}

int main(void) {
    int n, d;
    if (scanf("%d %d", &n, &d) != 2) return 0;
    int heaviest = 0, total = 0; /* total <= 5 * 10^8, so an int is enough here */
    for (int i = 0; i < n; i++) {
        scanf("%d", &w[i]);
        if (w[i] > heaviest) heaviest = w[i];
        total += w[i];
    }
    /* Decision: can capacity cap ship all parcels, in order, in d days? If cap works, cap + 1 works.
       lo = max(w): a smaller tempo cannot carry the heaviest parcel. hi = sum(w): 1 day carries everything. */
    int lo = heaviest, hi = total, ans = total;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (days_at(n, mid) <= d) {
            ans = mid;
            hi = mid - 1;
        } else {
            lo = mid + 1;
        }
    }
    printf("%d\n", ans);
    return 0;
}
