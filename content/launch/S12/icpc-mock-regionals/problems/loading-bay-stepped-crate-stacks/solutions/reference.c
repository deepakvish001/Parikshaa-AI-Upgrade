#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long count_stacks(long long n, long long d, long long m) {
    long long total = 0;
    long long k = 2;
    long long rest = n - d;
    while (rest >= 0 && rest / k >= m) {
        if (rest % k == 0) total++;
        rest -= d * k;
        k++;
    }
    return total;
}

int main(void) {
    long long n, d, m;
    if (scanf("%lld %lld %lld", &n, &d, &m) != 3) return 0;
    printf("%lld\n", count_stacks(n, d, m));
    return 0;
}
