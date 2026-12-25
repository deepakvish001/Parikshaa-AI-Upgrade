#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LIMIT 8000000000000000000LL

static long long values[40000], weights[40000];
static int terms = 0;

static unsigned long long changes(long long t) {
    unsigned long long sum = 0;
    for (int i = 0; i < terms; i++) sum += (unsigned long long)weights[i] * (unsigned long long)(t / values[i]);
    return sum;
}

long long flip_second(long long x, int k, const long long* periods) {
    terms = 0;
    for (int i = 0; i < k; i++) {
        long long p = periods[i];
        int old = terms;
        values[terms] = p;
        weights[terms++] = 1;
        for (int j = 0; j < old; j++) {
            long long a = values[j], b = p;
            while (b != 0) {
                long long r = a % b;
                a = b;
                b = r;
            }
            long long q = p / a;
            if (values[j] <= LIMIT / q) {
                values[terms] = values[j] * q;
                weights[terms++] = -2 * weights[j];
            }
        }
    }
    if ((long long)changes(LIMIT) < x) return -1;
    long long low = 0, high = LIMIT;
    while (high - low > 1) {
        long long mid = low + (high - low) / 2;
        if ((long long)changes(mid) >= x) high = mid;
        else low = mid;
    }
    return high;
}

int main(void) {
    int k;
    long long x, periods[20];
    if (scanf("%d %lld", &k, &x) != 2) return 0;
    for (int i = 0; i < k; i++) scanf("%lld", &periods[i]);
    printf("%lld\n", flip_second(x, k, periods));
    return 0;
}
