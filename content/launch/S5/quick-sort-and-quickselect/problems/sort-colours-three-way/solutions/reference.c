#include <stdio.h>
#include <stdlib.h>

/* One pass of the Dutch national flag partition on s[0..n-1], in place.
   Invariant while mid <= hi: s[0..lo-1] are R, s[lo..mid-1] are W, s[mid..hi] are not seen yet,
   s[hi+1..n-1] are B. A swap of a position with itself is skipped and not counted. */
int flag_sort(char *s, int n) {
    int lo = 0, mid = 0, hi = n - 1, swaps = 0;
    while (mid <= hi) {
        if (s[mid] == 'R') {
            if (lo != mid) {
                char t = s[lo]; s[lo] = s[mid]; s[mid] = t;
                swaps++;
            }
            lo++;
            mid++;
        } else if (s[mid] == 'W') {
            mid++;
        } else {
            if (mid != hi) {
                char t = s[mid]; s[mid] = s[hi]; s[hi] = t;
                swaps++;
            }
            hi--;
        }
    }
    return swaps;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc(n + 2);
    scanf("%s", s);
    int swaps = flag_sort(s, n);
    printf("%s\n%d\n", s, swaps);
    free(s);
    return 0;
}
