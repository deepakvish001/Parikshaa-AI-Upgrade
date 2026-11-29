#include <stdio.h>

int main(void) {
    long long a, b, k;
    if (scanf("%lld %lld %lld", &a, &b, &k) != 3) return 0;
    long long count = 0;
    long long last = 0;
    for (long long i = a; i < b; i += k) {   /* long long: i + k can pass 2^31 - 1 */
        count = count + 1;
        last = i;
    }
    if (count == 0) {
        printf("0 NONE\n");
    } else {
        printf("%lld %lld\n", count, last);
    }
    return 0;
}
