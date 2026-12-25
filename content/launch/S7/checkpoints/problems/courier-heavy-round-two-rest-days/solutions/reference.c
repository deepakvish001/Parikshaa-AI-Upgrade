#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_pay(int n, const long long* light, const long long* heavy) {
    long long three = 0, two = 0, one = 0;
    for (int i = 0; i < n; i++) {
        long long a = one + light[i], b = three + heavy[i];
        long long now = a > b ? a : b;
        three = two; two = one; one = now;
    }
    return one;
}

int main(void) {
    int n;
    static long long light[100000], heavy[100000];
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &light[i]);
    for (int i = 0; i < n; i++) scanf("%lld", &heavy[i]);
    printf("%lld\n", best_pay(n, light, heavy));
    return 0;
}
