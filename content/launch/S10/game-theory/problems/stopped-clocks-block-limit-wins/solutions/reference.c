#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* range i is l[i]..r[i]. big is M. Return the number of limits in 1..M where the second keeper wins. */
long long count_limits(int m, long long big, const long long* l, const long long* r) {
    long long gray = 0, plain = 0;
    for (int i = 0; i < m; i++) {
        long long a = l[i] - 1, b = r[i];
        gray ^= b ^ (b >> 1) ^ a ^ (a >> 1);
        plain ^= b ^ a;
    }
    long long count = 0;
    for (long long power = 1; power <= big; power *= 2) {
        long long value = (gray & (power - 1)) | (plain & power);
        if (value == 0) {
            long long last = 2 * power - 1 < big ? 2 * power - 1 : big;
            count += last - power + 1;
        }
    }
    return count;
}

int main(void) {
    int m;
    long long big;
    if (scanf("%d %lld", &m, &big) != 2) return 0;
    long long* l = (long long*)malloc(m * sizeof(long long));
    long long* r = (long long*)malloc(m * sizeof(long long));
    for (int i = 0; i < m; i++) scanf("%lld %lld", &l[i], &r[i]);
    printf("%lld\n", count_limits(m, big, l, r));
    free(l);
    free(r);
    return 0;
}
