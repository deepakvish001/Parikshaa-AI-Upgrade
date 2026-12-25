#include <stdio.h>

int compare_order(unsigned int have, int order) {
    long long a = order, b = (int)have;
    return a < b ? -1 : a > b ? 1 : 0;
}

long long after_order(unsigned int have, int order) {
    return (long long)have - order;
}

int main(void) {
    unsigned int have;
    int q, order;
    if (scanf("%u %d", &have, &q) != 2) return 0;
    while (q--) {
        if (scanf("%d", &order) != 1) return 0;
        int sign = compare_order(have, order);
        long long now = after_order(have, order);
        if (now < 0) {
            printf("%d NO %lld\n", sign, -now);
        } else if (now > 4000000000LL) {
            printf("%d FULL %u\n", sign, have);
        } else {
            have = (unsigned int)now;
            printf("%d OK %u\n", sign, have);
        }
    }
    return 0;
}
