#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_stock(int n, const long long* a, const long long* w) {
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > high) high = a[i];
    while (low < high) {
        long long T = (low + high + 1) / 2, carry = 0;
        for (int i = 0; i + 1 < n; i++) {
            long long have = a[i] + carry - T;
            if (have >= 0) carry = have > w[i] ? have - w[i] : 0;
            else carry = have - w[i];
        }
        if (a[n - 1] + carry >= T) low = T;
        else high = T - 1;
    }
    return low;
}

int main(void) {
    static long long a[50005], w[50005];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    for (int i = 0; i + 1 < n; i++) scanf("%lld", &w[i]);
    printf("%lld\n", best_stock(n, a, w));
    return 0;
}
