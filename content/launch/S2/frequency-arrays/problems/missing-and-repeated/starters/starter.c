#include <stdio.h>

static int a[100000];
static int cnt[100001]; /* a global array starts full of zeros */

struct repeated_missing {
    int repeated;
    int missing;
};

/* The values of a are the numbers 1..n, except that one number appears twice
   and one number is missing. Return the repeated one and the missing one. */
struct repeated_missing repeated_and_missing(const int *a, int n) {
    struct repeated_missing r;
    r.repeated = 0;
    r.missing = 0;
    /* TODO: your code here */
    return r;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    struct repeated_missing r = repeated_and_missing(a, n);
    printf("%d %d\n", r.repeated, r.missing);
    return 0;
}
