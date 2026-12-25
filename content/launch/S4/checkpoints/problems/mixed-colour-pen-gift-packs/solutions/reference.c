#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the largest number of packs. */
long long most_packs(long long k, const long long* stock, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += stock[i];
    long long low = 0, high = total / k;
    while (low < high) {
        long long mid = (low + high + 1) / 2;
        long long usable = 0;
        for (int i = 0; i < n; i++) usable += stock[i] < mid ? stock[i] : mid;
        if (usable >= mid * k) low = mid;
        else high = mid - 1;
    }
    return low;
}

int main(void) {
    int n;
    long long k;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    long long* stock = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &stock[i]);
    printf("%lld\n", most_packs(k, stock, n));
    free(stock);
    return 0;
}
