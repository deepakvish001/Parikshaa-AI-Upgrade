#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long power_mod(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % 1000000007)
        if (e & 1) r = r * b % 1000000007;
    return r;
}

long long count_single_top(int n, const int* a) {
    const long long M = 1000000007;
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    int* ends = (int*)calloc(top + 1, sizeof(int));
    for (int i = 0; i < n; i++) ends[a[i]]++;
    long long tall = n, low = 1, total = 0;
    for (int v = 1; v <= top; v++) {
        total = (total + tall * power_mod(v - 1, tall - 1) % M * low) % M;
        tall -= ends[v];
        low = low * power_mod(v, ends[v]) % M;
    }
    free(ends);
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", count_single_top(n, a));
    free(a);
    return 0;
}
