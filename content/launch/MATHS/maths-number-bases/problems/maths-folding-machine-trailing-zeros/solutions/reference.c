#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Zeros at the end of a[0] * a[1] * ... written in base b. */
long long ending_zeros(const int* a, int n, int b) {
    int prime[40], power[40], m = 0;
    for (int d = 2; (long long)d * d <= b; d++) {
        int e = 0;
        while (b % d == 0) {
            b /= d;
            e++;
        }
        if (e) {
            prime[m] = d;
            power[m++] = e;
        }
    }
    if (b > 1) {
        prime[m] = b;
        power[m++] = 1;
    }
    long long best = -1;
    for (int i = 0; i < m; i++) {
        long long total = 0;
        for (int j = 0; j < n; j++) {
            int x = a[j];
            while (x % prime[i] == 0) {
                x /= prime[i];
                total++;
            }
        }
        if (best < 0 || total / power[i] < best) best = total / power[i];
    }
    return best;
}

int main(void) {
    int n, b;
    if (scanf("%d %d", &n, &b) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", ending_zeros(a, n, b));
    free(a);
    return 0;
}
