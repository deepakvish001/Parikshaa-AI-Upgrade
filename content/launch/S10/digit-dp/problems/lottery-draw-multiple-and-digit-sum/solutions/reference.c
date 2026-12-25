#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static int order(const void* a, const void* b) {
    long long x = *(const long long*)a, y = *(const long long*)b;
    return (x > y) - (x < y);
}

static long long below(const long long* keys, long long count, long long key) {
    long long a = 0, b = count;
    while (a < b) {
        long long m = (a + b) / 2;
        if (keys[m] < key) a = m + 1;
        else b = m;
    }
    return a;
}

/* Tickets 1..n that are divisible by k and have digit sum s. */
long long count_winners(long long n, long long k, int s) {
    long long block = 1;
    int length = 0;
    for (long long v = n; v > 0; v /= 10) length++;
    for (int i = 0; i < length / 2; i++) block *= 10;
    long long top = n / block, rest = n % block;
    long long size = block > top + 1 ? block : top + 1;
    int* digits = (int*)calloc(size, sizeof(int));
    for (long long i = 1; i < size; i++) digits[i] = digits[i / 10] + i % 10;
    long long* keys = (long long*)malloc(block * sizeof(long long));
    for (long long lo = 0; lo < block; lo++) keys[lo] = digits[lo] * k + lo % k;
    qsort(keys, block, sizeof(long long), order);
    long long total = 0;
    for (long long hi = 0; hi < top; hi++) {
        int want = s - digits[hi];
        if (want >= 0) {
            long long key = want * k + (k - hi * block % k) % k;
            total += below(keys, block, key + 1) - below(keys, block, key);
        }
    }
    int want = s - digits[top];
    for (long long lo = 0; lo <= rest; lo++)
        if (digits[lo] == want && (top * block + lo) % k == 0) total++;
    free(digits);
    free(keys);
    return total;
}

int main(void) {
    long long n, k;
    int s;
    if (scanf("%lld %lld %d", &n, &k, &s) != 3) return 0;
    printf("%lld\n", count_winners(n, k, s));
    return 0;
}
