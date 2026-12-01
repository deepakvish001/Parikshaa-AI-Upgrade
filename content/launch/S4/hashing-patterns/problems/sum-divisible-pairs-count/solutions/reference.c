#include <stdio.h>
#include <stdlib.h>

/* Turn every value into its remainder in 0..k-1 and sort the remainders. Equal remainders then
   form runs. A run of remainder 0 pairs inside itself, and so does a run of remainder k / 2 when
   k is even. Any other remainder r pairs with remainder k - r: walk 2 pointers from both ends. */
static long long r[200000];

static int cmp(const void *x, const void *y) {
    long long p = *(const long long *)x, q = *(const long long *)y;
    return (p > q) - (p < q);
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) {
        long long v;
        scanf("%lld", &v);
        r[i] = ((v % k) + k) % k; /* C's % can be negative, so shift into 0..k-1 */
    }
    qsort(r, n, sizeof(long long), cmp);
    long long pairs = 0;
    /* run of remainder 0 at the front */
    int lo = 0;
    while (lo < n && r[lo] == 0) lo++;
    pairs += (long long)lo * (lo - 1) / 2;
    int hi = n - 1;
    /* now r[lo..hi] are all in 1..k-1; match remainder x with k - x */
    while (lo <= hi) {
        long long a = r[lo], b = r[hi];
        if (a + b < k) {
            lo++;
        } else if (a + b > k) {
            hi--;
        } else if (a == b) {
            /* a = b = k / 2: every pair inside this run counts */
            long long f = hi - lo + 1;
            pairs += f * (f - 1) / 2;
            break;
        } else {
            long long ca = 0, cb = 0;
            while (lo <= hi && r[lo] == a) { lo++; ca++; }
            while (hi >= lo && r[hi] == b) { hi--; cb++; }
            pairs += ca * cb;
        }
    }
    printf("%lld\n", pairs);
    return 0;
}
