#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define FAR 1000000000000000000LL
static long long under_[1 << 18], over_[1 << 18];
static int size_;

static long long low2(long long a, long long b) { return a < b ? a : b; }

static void put(long long* tree, int at, long long value) {
    int node = size_ + at;
    tree[node] = value;
    for (node >>= 1; node; node >>= 1) tree[node] = low2(tree[2 * node], tree[2 * node + 1]);
}

static long long lowest(const long long* tree, int left, int right) {
    long long best = FAR;
    for (left += size_, right += size_; left < right; left >>= 1, right >>= 1) {
        if (left & 1) best = low2(best, tree[left++]);
        if (right & 1) best = low2(best, tree[--right]);
    }
    return best;
}

static int by_value(const void* x, const void* y) {
    long long a = *(const long long*)x, b = *(const long long*)y;
    return a < b ? -1 : a > b;
}

/* a[0..n-1] are the waterholes in day order. Return the smallest total distance. */
long long least_driving(int n, int d, long long s, long long t, const long long* a) {
    static long long run[80005], swap_at[80005], keys[80005];
    static int place[80005], used[80005];
    for (int i = 1; i < n; i++) run[i] = run[i - 1] + llabs(a[i] - a[i - 1]);
    for (int i = 0; i < n; i++) keys[i] = a[i];
    qsort(keys, n, sizeof(long long), by_value);
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (keys[mid] < a[i]) lo = mid + 1;
            else hi = mid;
        }
        place[i] = lo + used[lo]++;
    }
    size_ = 1;
    while (size_ < n) size_ *= 2;
    for (int i = 0; i < 2 * size_; i++) under_[i] = over_[i] = FAR;
    for (int i = 0; i + 1 < n; i++) {
        int old = i - d - 1;
        if (old >= 0) {
            put(under_, place[old], FAR);
            put(over_, place[old], FAR);
        }
        long long x = a[i + 1];
        int cut = 0, hi = n;
        while (cut < hi) {
            int mid = (cut + hi) / 2;
            if (keys[mid] <= x) cut = mid + 1;
            else hi = mid;
        }
        long long best = low2(lowest(under_, 0, cut) + x, lowest(over_, cut, n) - x) + run[i];
        if (i < d) {
            long long first = low2(llabs(a[0] - s) + llabs(x - t), llabs(a[0] - t) + llabs(x - s)) + run[i];
            best = low2(best, first);
        }
        swap_at[i] = best;
        long long base = best - run[i + 1];
        put(under_, place[i], base - a[i]);
        put(over_, place[i], base + a[i]);
    }
    long long total = FAR;
    if (n <= d) total = low2(llabs(a[0] - s), llabs(a[0] - t)) + run[n - 1];
    for (int j = n - 1 - d > 0 ? n - 1 - d : 0; j + 1 < n; j++)
        total = low2(total, swap_at[j] + run[n - 1] - run[j + 1]);
    return total;
}

int main(void) {
    static long long a[80005];
    int n, d;
    long long s, t;
    if (scanf("%d %d %lld %lld", &n, &d, &s, &t) != 4) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", least_driving(n, d, s, t, a));
    return 0;
}
