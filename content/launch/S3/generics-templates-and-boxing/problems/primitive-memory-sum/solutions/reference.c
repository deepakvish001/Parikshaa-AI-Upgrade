#include <stdio.h>
#include <stdlib.h>

#define M 1000000001LL
#define P 1000000007LL

int main(void) {
    int n;
    long long s, A, C;
    if (scanf("%d %lld %lld %lld", &n, &s, &A, &C) != 4) return 0;
    int *a = malloc((size_t)n * sizeof(int));   /* 4 bytes per value: 20 MB at most */
    long long x = s;
    for (int i = 0; i < n; i++) {
        x = (A * x + C) % M;
        a[i] = (int)x;
    }
    long long total = 0;
    for (int i = 0, j = n - 1; i < j; i++, j--) total = (total + 2 * ((long long)a[i] * a[j] % P)) % P;
    if (n % 2 == 1) {
        long long mid = a[n / 2];
        total = (total + mid * mid % P) % P;
    }
    printf("%lld\n", total);
    free(a);
    return 0;
}
