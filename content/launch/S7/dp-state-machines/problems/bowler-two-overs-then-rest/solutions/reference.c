#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_spell(int n, const int* value) {
    long long rest = 0, one = -1000000000000LL, two = -1000000000000LL;
    for (int i = 0; i < n; i++) {
        long long newRest = rest > one ? rest : one;
        if (two > newRest) newRest = two;
        long long newTwo = one + value[i];
        one = rest + value[i];
        two = newTwo;
        rest = newRest;
    }
    long long result = rest > one ? rest : one;
    return two > result ? two : result;
}

int main(void) {
    static int value[100000];
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &value[i]);
    printf("%lld\n", best_spell(n, value));
    return 0;
}
