#include <stdio.h>

static int a[100000];
static int seen[1000001]; /* a global array starts full of zeros */

/* Return the length of the longest prefix of a with no repeated value. */
int longest_distinct_prefix(const int *a, int n) {
    for (int i = 0; i < n; i++) {
        if (seen[a[i]] == 1) return i; /* a[i] was played before: i songs */
        seen[a[i]] = 1;
    }
    return n; /* no song repeats */
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%d\n", longest_distinct_prefix(a, n));
    return 0;
}
