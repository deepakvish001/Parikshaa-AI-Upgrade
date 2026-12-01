#include <stdio.h>
#include <stdlib.h>

/* The spike is a stack kept in arrays with a size counter. slips[i] is the i-th slip from the bottom.
   pre[i] is the total of the bottom i slips, so pre[0] = 0. Totals reach about 6 * 10^13: long long. */
static long long *slips;
static long long *pre;
static int size = 0;

void push_slip(long long x) {
    slips[size] = x;
    pre[size + 1] = pre[size] + x;
    size++;
}

void pull_slip(void) {
    if (size == 0) return; /* an empty spike: nothing happens */
    size--;                /* pre[0..size] still holds the right totals of the bottom slips */
}

long long top_total(long long k) {
    int s = size;
    int take = k < s ? (int)k : s; /* fewer than k slips: take all of them */
    return pre[s] - pre[s - take];
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    slips = malloc(sizeof(long long) * (q + 1));
    pre = malloc(sizeof(long long) * (q + 2));
    pre[0] = 0;
    for (int i = 0; i < q; i++) {
        char c[4];
        scanf("%3s", c);
        if (c[0] == '+') {
            long long x;
            scanf("%lld", &x);
            push_slip(x);
        } else if (c[0] == '-') {
            pull_slip();
        } else {
            long long k;
            scanf("%lld", &k);
            printf("%lld\n", top_total(k));
        }
    }
    return 0;
}
