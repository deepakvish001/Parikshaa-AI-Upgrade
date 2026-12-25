#include <limits.h>
#define FAR_ (LLONG_MAX / 4)
typedef struct {
    long long w, add, low;
    long long left[50010], right[50010];
} Side;

static Side sa, sb;
static long long spots[50010];
static int size_;

static int cmp_(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static int index_(long long v) {
    int lo = 0, hi = size_ - 1;
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (spots[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    return lo + 1;
}

static void put_(Side* d, long long y, long long value) {
    int k = index_(y);
    for (int i = k; i <= size_; i += i & -i) if (value - d->w * y < d->left[i]) d->left[i] = value - d->w * y;
    for (int i = size_ + 1 - k; i <= size_; i += i & -i) if (value + d->w * y < d->right[i]) d->right[i] = value + d->w * y;
    if (value < d->low) d->low = value;
}

static long long ask_(const Side* d, long long at) {
    int k = index_(at);
    long long a = FAR_, b = FAR_;
    for (int i = k; i > 0; i &= i - 1) if (d->left[i] < a) a = d->left[i];
    for (int i = size_ + 1 - k; i > 0; i &= i - 1) if (d->right[i] < b) b = d->right[i];
    a += d->w * at;
    b -= d->w * at;
    return (a < b ? a : b) + d->add;
}

/* x[0..n-1] lists the calls in order. Returns the smallest total cost. */
long long cheapest_trips(long long p, long long q, long long s, long long t, int n, const long long* x) {
    for (int i = 0; i < n; i++) spots[i] = x[i];
    spots[n] = s;
    spots[n + 1] = t;
    qsort(spots, n + 2, sizeof(long long), cmp_);
    size_ = 0;
    for (int i = 0; i < n + 2; i++) if (!size_ || spots[size_ - 1] != spots[i]) spots[size_++] = spots[i];
    sa.w = q;
    sb.w = p;
    sa.add = sb.add = 0;
    sa.low = sb.low = FAR_;
    for (int i = 0; i <= size_; i++) sa.left[i] = sa.right[i] = sb.left[i] = sb.right[i] = FAR_;
    long long r = x[0];
    put_(&sa, t, p * llabs(r - s));
    put_(&sb, s, q * llabs(r - t));
    for (int i = 1; i < n; i++) {
        long long at = x[i];
        long long newA = ask_(&sb, at), newB = ask_(&sa, at);
        sa.add += p * llabs(at - r);
        sb.add += q * llabs(at - r);
        put_(&sa, r, newA - sa.add);
        put_(&sb, r, newB - sb.add);
        r = at;
    }
    long long a = sa.low + sa.add, b = sb.low + sb.add;
    return a < b ? a : b;
}

int main(void) {
    static long long x[50005];
    int n;
    long long p, q, s, t;
    if (scanf("%d %lld %lld %lld %lld", &n, &p, &q, &s, &t) != 5) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &x[i]);
    printf("%lld\n", cheapest_trips(p, q, s, t, n, x));
    return 0;
}
