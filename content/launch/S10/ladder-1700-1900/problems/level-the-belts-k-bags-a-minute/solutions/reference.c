#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long min_minutes(int n, int k, const int* a) {
    long long total = 0, small = a[0], big = a[0];
    for (int i = 0; i < n; i++) {
        total += a[i];
        if (a[i] < small) small = a[i];
        if (a[i] > big) big = a[i];
    }
    if (k == n) return small == big ? 0 : -1;
    long long g = n, other = k;
    while (other != 0) {
        long long r = g % other;
        g = other;
        other = r;
    }
    if (total % g) return -1;
    long long step = k / g;
    long long r0 = step, r1 = (n / g) % step, x0 = 0, x1 = 1;
    while (r1 != 0) {
        long long q = r0 / r1;
        long long r = r0 - q * r1, x = x0 - q * x1;
        r0 = r1;
        r1 = r;
        x0 = x1;
        x1 = x;
    }
    long long inverse = (x0 % step + step) % step;
    long long rest = (total / g % step) * inverse % step;
    long long low = (total - k * small + n - k - 1) / (n - k);
    if (big > low) low = big;
    long long target = low + ((rest - low) % step + step) % step;
    return (n * target - total) / k;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", min_minutes(n, k, a));
    return 0;
}
