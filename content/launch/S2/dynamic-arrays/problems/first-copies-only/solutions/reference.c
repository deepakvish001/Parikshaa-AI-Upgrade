#include <stdio.h>

#define MAX_TOKEN 1000000

static long long v[100000], firsts[100000];
static char seen[MAX_TOKEN + 1];

/* Copy the first copy of each token of v (n values) into firsts, in order. Return how many. */
int first_copies(const long long *v, int n, long long *firsts) {
    int m = 0;
    for (int i = 0; i < n; i++) {
        long long x = v[i];
        if (seen[x]) continue;
        seen[x] = 1;
        firsts[m] = x;
        m++;
    }
    return m;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &v[i]);
    int m = first_copies(v, n, firsts);
    printf("%d\n", m);
    for (int i = 0; i < m; i++) {
        if (i > 0) putchar(' ');
        printf("%lld", firsts[i]);
    }
    putchar('\n');
    return 0;
}
