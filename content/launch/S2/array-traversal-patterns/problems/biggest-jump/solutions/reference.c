#include <stdio.h>

static long long a[100000];

/* Look at every pair of neighbours. The jump is the size of the change, so a drop counts too.
   A jump can reach 4000000000, so it is a long long, not an int. */
long long biggest_jump(const long long *a, int n) {
    long long best = 0;
    for (int i = 1; i < n; i++) {
        long long d = a[i] - a[i - 1];
        if (d < 0) d = -d;
        if (d > best) {
            best = d;
        }
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    printf("%lld\n", biggest_jump(a, n));
    return 0;
}
