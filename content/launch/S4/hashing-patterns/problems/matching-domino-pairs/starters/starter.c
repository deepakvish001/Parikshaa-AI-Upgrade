#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long pairs = 0;
    for (int i = 0; i < n; i++) {
        long long a, b;
        scanf("%lld %lld", &a, &b);
        /* TODO: count the earlier tiles that match tile i */
    }
    printf("%lld\n", pairs);
    return 0;
}
