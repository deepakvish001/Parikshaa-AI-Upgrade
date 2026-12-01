#include <stdio.h>

static int a[200000];

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    /* w = the slot where the next box must stand; r = the slot we are reading.
       Every slot from w to r - 1 is empty, so a[w] is 0 whenever w < r. */
    int w = 0;
    long long lifted = 0;
    for (int r = 0; r < n; r++) {
        if (a[r] != 0) {
            if (r != w) {
                int t = a[w]; a[w] = a[r]; a[r] = t;
                lifted++;
            }
            w++;
        }
    }
    for (int i = 0; i < n; i++) printf(i ? " %d" : "%d", a[i]);
    printf("\n%lld\n", lifted);
    return 0;
}
