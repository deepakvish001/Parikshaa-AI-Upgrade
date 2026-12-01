#include <stdio.h>
#include <stdlib.h>

/* a < b. A queue hands out the numbers in increasing order: shorter numbers first,
   and among numbers of one length, the one with the smaller start first.
   The queue is an array with a head index: each taken number adds two, so 2m + 2 cells are enough.
   The 100000-th number has 16 digits, so long long is needed. */
long long *build_tokens(int a, int b, int m) {
    long long *q = (long long *)malloc(sizeof(long long) * (2 * (size_t)m + 2));
    long long *tokens = (long long *)malloc(sizeof(long long) * (size_t)m);
    int head = 0, tail = 0, got = 0;
    q[tail++] = a;
    q[tail++] = b;
    while (got < m) {
        long long x = q[head++];
        tokens[got++] = x;
        q[tail++] = x * 10 + a;
        q[tail++] = x * 10 + b;
    }
    free(q);
    return tokens;
}

int main(void) {
    int d1, d2, t;
    if (scanf("%d %d %d", &d1, &d2, &t) != 3) return 0;
    int a = d1 < d2 ? d1 : d2, b = d1 < d2 ? d2 : d1;
    int *ks = (int *)malloc(sizeof(int) * t);
    int m = 0;
    for (int i = 0; i < t; i++) {
        scanf("%d", &ks[i]);
        if (ks[i] > m) m = ks[i];
    }
    long long *tokens = build_tokens(a, b, m);
    for (int i = 0; i < t; i++) printf("%lld\n", tokens[ks[i] - 1]);
    free(tokens);
    free(ks);
    return 0;
}
