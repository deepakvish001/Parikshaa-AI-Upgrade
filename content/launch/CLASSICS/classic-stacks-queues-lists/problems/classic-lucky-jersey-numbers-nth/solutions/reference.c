#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* primes holds k primes. Return the n-th lucky number. */
long long nth_jersey(int n, int k, const int* primes) {
    long long* lucky = (long long*)malloc(n * sizeof(long long));
    long long* product = (long long*)malloc(k * sizeof(long long));
    int* at = (int*)calloc(k, sizeof(int));
    lucky[0] = 1;
    for (int j = 0; j < k; j++) product[j] = primes[j];
    for (int size = 1; size < n; size++) {
        long long best = product[0];
        for (int j = 1; j < k; j++)
            if (product[j] < best) best = product[j];
        lucky[size] = best;
        for (int j = 0; j < k; j++)
            if (product[j] == best) product[j] = primes[j] * lucky[++at[j]];
    }
    long long result = lucky[n - 1];
    free(lucky);
    free(product);
    free(at);
    return result;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int primes[105];
    for (int j = 0; j < k; j++) scanf("%d", &primes[j]);
    printf("%lld\n", nth_jersey(n, k, primes));
    return 0;
}
