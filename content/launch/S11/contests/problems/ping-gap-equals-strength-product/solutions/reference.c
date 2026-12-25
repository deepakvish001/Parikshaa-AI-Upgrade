#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[0..n-1] are the strengths. Return the number of pairs i < j with j - i = a[i] * a[j]. */
long long echo_pairs(int n, const int* a) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        long long x = a[i];
        long long limit = (n - 1) / x;
        if (x < limit) limit = x;
        for (long long v = 1; v <= limit; v++) {
            long long right = i + x * v, left = i - x * v;
            if (right < n && a[right] == v) total++;
            if (v < x && left >= 0 && a[left] == v) total++;
        }
    }
    return total;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    printf("%lld\n", echo_pairs(n, a));
    return 0;
}
