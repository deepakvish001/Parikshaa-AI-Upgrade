#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int paid_for(int x, int k) {
    return x - x / (k + 1);
}

long long total_paid(int q, int k, const int* x) {
    long long total = 0;
    for (int i = 0; i < q; i++) total += paid_for(x[i], k);
    return total;
}

int main(void) {
    int q, k;
    if (scanf("%d %d", &q, &k) != 2) return 0;
    int* x = (int*)malloc(q * sizeof(int));
    for (int i = 0; i < q; i++) scanf("%d", &x[i]);
    printf("%lld\n", total_paid(q, k, x));
    free(x);
    return 0;
}
