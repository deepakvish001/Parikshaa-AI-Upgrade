#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int enough(int n, const int* posts, int z, const int* rx, const int* ry, int k, int d) {
    int used = 0, j = 0;
    long long cur = posts[0];
    for (int i = 1; i < n; i++) {
        while (posts[i] - cur > d) {
            long long pos = cur + d;
            while (j < z && ry[j] <= pos) j++;
            if (j < z && rx[j] < pos) pos = rx[j];
            if (pos <= cur) return 0;
            cur = pos;
            used++;
            if (used > k) return 0;
        }
        cur = posts[i];
    }
    return 1;
}
/* posts is increasing; stretch i is (rx[i], ry[i]). Returns the smallest widest gap. */
int smallest_gap(int n, const int* posts, int z, const int* rx, const int* ry, int k) {
    int lo = 1, hi = 1;
    for (int i = 1; i < n; i++)
        if (posts[i] - posts[i - 1] > hi) hi = posts[i] - posts[i - 1];
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (enough(n, posts, z, rx, ry, k, mid)) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main(void) {
    static int posts[20005], rx[20005], ry[20005];
    int n, z, k;
    if (scanf("%d %d %d", &n, &z, &k) != 3) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &posts[i]);
    for (int i = 0; i < z; i++) scanf("%d %d", &rx[i], &ry[i]);
    printf("%d\n", smallest_gap(n, posts, z, rx, ry, k));
    return 0;
}
