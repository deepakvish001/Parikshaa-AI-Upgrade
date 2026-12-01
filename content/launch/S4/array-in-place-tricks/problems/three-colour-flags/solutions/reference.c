#include <stdio.h>

static int a[200000];
static char out[400002];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* 0-based: a[0..low-1] are 0s, a[low..mid-1] are 1s, a[high+1..n-1] are 2s. */
    int low = 0, mid = 0, high = n - 1;
    long long swaps = 0; /* only swaps where the 2 flags have different colours */
    while (mid <= high) {
        if (a[mid] == 0) {
            if (a[low] != a[mid]) {
                int t = a[low]; a[low] = a[mid]; a[mid] = t;
                swaps++;
            }
            low++;
            mid++;
        } else if (a[mid] == 1) {
            mid++;
        } else {
            if (a[mid] != a[high]) {
                int t = a[mid]; a[mid] = a[high]; a[high] = t;
                swaps++;
            }
            high--; /* mid stays: the flag from high is not looked at yet */
        }
    }
    int len = 0;
    for (int i = 0; i < n; i++) {
        if (i) out[len++] = ' ';
        out[len++] = (char)('0' + a[i]);
    }
    out[len] = '\0';
    printf("%s\n%lld\n", out, swaps);
    return 0;
}
