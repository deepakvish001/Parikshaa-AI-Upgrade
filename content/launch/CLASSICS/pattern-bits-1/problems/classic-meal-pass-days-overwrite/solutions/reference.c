#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the old pass with bits i..j replaced by plan. */
long long put_days(long long old, long long plan, int i, int j) {
    long long mask = ((1LL << (j - i + 1)) - 1) << i;
    long long kept = old & ~mask;
    return kept | (plan << i);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long old, plan;
        int i, j;
        if (scanf("%lld %lld %d %d", &old, &plan, &i, &j) != 4) return 0;
        printf("%lld\n", put_days(old, plan, i, j));
    }
    return 0;
}
