#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the shade of tile i + 1. Return the number of choices (i, j, r). */
long long count_cuts(int n, const int* a) {
    static int prefix[50001], first_buf[50001], second_buf[50001], starts_a[50001], starts_b[50001];
    static int upto[100002], zeros[50001], ones[50001];
    int m = n + 1;
    int *order = first_buf, *next_order = second_buf, *starts = starts_a, *next_starts = starts_b;
    prefix[0] = 0;
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
    for (int i = 0; i < m; i++) order[i] = i;
    starts[0] = 0;
    int groups = 1;
    long long total = 0;
    for (int h = 29; h >= 0; h--) {
        int seen[2] = {0, 0};
        for (int i = 0; i < m; i++) {
            seen[(prefix[i] >> h) & 1]++;
            upto[2 * i] = seen[0];
            upto[2 * i + 1] = seen[1];
        }
        int next_groups = 0, filled = 0;
        for (int g = 0; g < groups; g++) {
            int first = starts[g], last = g + 1 < groups ? starts[g + 1] : m;
            long long cnt[2] = {0, 0}, summed[2] = {0, 0};
            int z = 0, o = 0;
            for (int at = first; at < last; at++) {
                int r = order[at];
                int own = (prefix[r] >> h) & 1, other = own ^ 1;
                total += cnt[other] * upto[2 * r + other] - summed[other];
                cnt[own]++;
                summed[own] += upto[2 * r + own];
                if (own) ones[o++] = r;
                else zeros[z++] = r;
            }
            if (z) {
                next_starts[next_groups++] = filled;
                for (int i = 0; i < z; i++) next_order[filled++] = zeros[i];
            }
            if (o) {
                next_starts[next_groups++] = filled;
                for (int i = 0; i < o; i++) next_order[filled++] = ones[i];
            }
        }
        int* t = order; order = next_order; next_order = t;
        t = starts; starts = next_starts; next_starts = t;
        groups = next_groups;
    }
    return total;
}

int main(void) {
    static int a[50000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_cuts(n, a));
    return 0;
}
