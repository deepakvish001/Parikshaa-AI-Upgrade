#include <stdio.h>

int main(void) {
    long long a, k;
    if (scanf("%lld %lld", &a, &k) != 2) return 0;
    if (a % k == 0) {          /* no grams left over: whole packets only */
        printf("YES\n");
    } else {
        printf("NO\n");
    }
    return 0;
}
