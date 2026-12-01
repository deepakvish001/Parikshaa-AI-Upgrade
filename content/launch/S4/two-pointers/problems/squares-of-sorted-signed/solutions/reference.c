#include <stdio.h>

static long long a[100000], res[100000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    /* A change can be 10^9 in size, so its square is up to 10^18: long long. */
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    /* The largest square is at one of the 2 ends. Fill res from the back with the larger end square. */
    int l = 0, r = n - 1;
    for (int k = n - 1; k >= 0; k--) {
        long long al = a[l] < 0 ? -a[l] : a[l];
        long long ar = a[r] < 0 ? -a[r] : a[r];
        if (al > ar) {
            res[k] = a[l] * a[l];
            l++;
        } else {
            res[k] = a[r] * a[r];
            r--;
        }
    }
    for (int k = 0; k < n; k++) printf(k ? " %lld" : "%lld", res[k]);
    printf("\n");
    return 0;
}
