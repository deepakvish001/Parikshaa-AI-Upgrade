#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the lucky moments and writes the counter number. */
long long token_counter(const char* token, long long k, long long* counter) {
    long long rest = 0, lucky = 0;
    for (int i = 0; token[i]; i++) {
        rest = (rest * 10 + (token[i] - '0')) % k;
        if (rest == 0) lucky++;
    }
    *counter = rest;
    return lucky;
}

int main(void) {
    static char token[100005];
    long long k, counter;
    if (scanf("%lld %100000s", &k, token) != 2) return 0;
    long long lucky = token_counter(token, k, &counter);
    printf("%lld %lld\n", lucky, counter);
    return 0;
}
