#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int by_value(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

/* return how many non-empty orders cost at most B when the costliest dish is free */
long long count_orders(int n, long long B, long long* price) {
    qsort(price, n, sizeof(long long), by_value);
    int half = n / 2;
    long long count = 0;
    long long* cheap = (long long*)calloc(1 << half, sizeof(long long));
    for (int i = 0; i < half; i++) {
        int m = 1 << i;
        for (int k = 0; k < m; k++) {
            if (cheap[k] <= B) count++;
            cheap[m + k] = cheap[k] + price[i];
        }
    }
    qsort(cheap, 1 << half, sizeof(long long), by_value);
    int size = 1 << (n - half);
    long long* bill = (long long*)calloc(size, sizeof(long long));
    long long* total = (long long*)calloc(size, sizeof(long long));
    for (int i = 0; i < n - half; i++) {
        int m = 1 << i;
        for (int k = 0; k < m; k++) {
            bill[m + k] = total[k];
            total[m + k] = total[k] + price[half + i];
        }
    }
    for (int k = 1; k < size; k++) {
        long long room = B - bill[k];
        int lo = 0, hi = 1 << half;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (cheap[mid] <= room) lo = mid + 1;
            else hi = mid;
        }
        count += lo;
    }
    free(cheap);
    free(bill);
    free(total);
    return count;
}

int main(void) {
    int n;
    long long B;
    if (scanf("%d %lld", &n, &B) != 2) return 0;
    long long price[40];
    for (int i = 0; i < n; i++) scanf("%lld", &price[i]);
    printf("%lld\n", count_orders(n, B, price));
    return 0;
}
