#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int find_id(const long long* keys, int len, long long v) {
    int lo = 0, hi = len;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (keys[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo < len && keys[lo] == v ? lo : len;
}

/* Return the smallest total number of stretches with sum t that lie inside one of k blocks. */
long long fewest_inquiries(int n, int k, long long t, const int* a) {
    long long* total = (long long*)malloc((n + 1) * sizeof(long long));
    long long* keys = (long long*)malloc((n + 1) * sizeof(long long));
    total[0] = 0;
    for (int i = 0; i < n; i++) total[i + 1] = total[i] + a[i];
    for (int i = 0; i <= n; i++) keys[i] = total[i];
    qsort(keys, n + 1, sizeof(long long), by_value);
    int spare = 0;
    for (int i = 0; i <= n; i++)
        if (spare == 0 || keys[spare - 1] != keys[i]) keys[spare++] = keys[i];
    int* own = (int*)malloc((n + 1) * sizeof(int));
    int* down = (int*)malloc((n + 1) * sizeof(int));
    int* up = (int*)malloc((n + 1) * sizeof(int));
    int* have = (int*)calloc(spare + 1, sizeof(int));
    for (int i = 0; i <= n; i++) {
        own[i] = find_id(keys, spare, total[i]);
        down[i] = find_id(keys, spare, total[i] - t);
        up[i] = find_id(keys, spare, total[i] + t);
    }
    int left = 0, right = 0;
    long long cost = 0;
    const long long inf = 1LL << 60;
    long long* best = (long long*)malloc((n + 1) * sizeof(long long));
    long long* nxt = (long long*)malloc((n + 1) * sizeof(long long));
    for (int i = 0; i <= n; i++) best[i] = inf;
    best[0] = 0;
    for (int m = 1; m <= k; m++) {
        for (int i = 0; i <= n; i++) nxt[i] = inf;
        int todo[200][4], size = 0;
        todo[0][0] = m, todo[0][1] = n, todo[0][2] = m - 1, todo[0][3] = n - 1;
        size = 1;
        while (size > 0) {
            size--;
            int lo = todo[size][0], hi = todo[size][1], from = todo[size][2], to = todo[size][3];
            int mid = (lo + hi) / 2;
            int last = to < mid - 1 ? to : mid - 1;
            while (left > from) left--, cost += have[up[left]], have[own[left]]++;
            while (right < mid + 1) cost += have[down[right]], have[own[right]]++, right++;
            while (right > mid + 1) right--, have[own[right]]--, cost -= have[down[right]];
            while (left < from) have[own[left]]--, cost -= have[up[left]], left++;
            long long value = inf;
            int cut = from;
            for (int i = from; i <= last; i++) {
                long long here = best[i] + cost;
                if (here < value) value = here, cut = i;
                have[own[left]]--, cost -= have[up[left]], left++;
            }
            nxt[mid] = value;
            if (lo < mid) {
                todo[size][0] = lo, todo[size][1] = mid - 1, todo[size][2] = from, todo[size][3] = cut;
                size++;
            }
            if (mid < hi) {
                todo[size][0] = mid + 1, todo[size][1] = hi, todo[size][2] = cut, todo[size][3] = to;
                size++;
            }
        }
        long long* swap = best;
        best = nxt;
        nxt = swap;
    }
    return best[n];
}

int main(void) {
    int n, k;
    long long t;
    if (scanf("%d %d %lld", &n, &k, &t) != 3) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", fewest_inquiries(n, k, t, a));
    return 0;
}
