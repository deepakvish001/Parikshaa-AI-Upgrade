#include <stdio.h>

int main(void) {
    long long s, d, t;
    if (scanf("%lld %lld %lld", &s, &d, &t) != 3) return 0;
    long long money = s;
    long long days = 0;
    /* keep saving while the target is not reached; money == t already counts as reached */
    while (money < t) {
        money += d;
        days++;
    }
    printf("%lld\n", days);
    return 0;
}
