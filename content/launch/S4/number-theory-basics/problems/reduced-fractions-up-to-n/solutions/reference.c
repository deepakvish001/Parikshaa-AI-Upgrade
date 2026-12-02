#include <stdio.h>

static int ns[50000];
static int phi[1000001];
static long long pre[1000001];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    int N = 1;
    for (int i = 0; i < q; i++) {
        scanf("%d", &ns[i]);
        if (ns[i] > N) N = ns[i];
    }
    /* phi sieve: start with phi[b] = b, then each prime p takes 1/p off its multiples */
    for (int b = 0; b <= N; b++) phi[b] = b;
    for (int p = 2; p <= N; p++)
        if (phi[p] == p)
            for (int m = p; m <= N; m += p) phi[m] -= phi[m] / p;
    /* prefix sums from b = 2, in 64 bits */
    pre[0] = pre[1] = 0;
    for (int b = 2; b <= N; b++) pre[b] = pre[b - 1] + phi[b];
    for (int i = 0; i < q; i++) printf("%lld\n", pre[ns[i]]);
    return 0;
}
