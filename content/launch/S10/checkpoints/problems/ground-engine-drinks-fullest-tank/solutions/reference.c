#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static long long above(const int* a, int n, long long h) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if (a[i] > h) total += a[i] - h;
    }
    return total;
}

/* Return the tank number (from 1) for the k-th litre and write what is left in it to *left. */
int kth_litre(const int* a, int n, long long k, long long* left) {
    long long low = 1, high = 1;
    for (int i = 0; i < n; i++) {
        if (a[i] > high) high = a[i];
    }
    while (low < high) {
        long long mid = (low + high) / 2;
        if (above(a, n, mid) < k) high = mid;
        else low = mid + 1;
    }
    long long rest = k - above(a, n, low);
    *left = low - 1;
    for (int i = 0; i < n; i++) {
        if (a[i] >= low && --rest == 0) return i + 1;
    }
    return 0;
}

int main(void) {
    static int a[100005];
    int n;
    long long k, left;
    if (scanf("%d %lld", &n, &k) != 2) return 0;
    for (int i = 0; i < n; i++) if (scanf("%d", &a[i]) != 1) return 0;
    int tank = kth_litre(a, n, k, &left);
    printf("%d %lld\n", tank, left);
    return 0;
}
