#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the tag number mod m. */
long long bin_number(const char* block, long long r, long long m) {
    long long part = 0, shift = 1 % m;
    for (int i = 0; block[i]; i++) {
        part = (part * 10 + (block[i] - '0')) % m;
        shift = shift * 10 % m;
    }
    long long value = 0;
    while (r > 0) {
        if (r & 1) value = (value * shift + part) % m;
        part = (part * shift + part) % m;
        shift = shift * shift % m;
        r >>= 1;
    }
    return value;
}

int main(void) {
    static char block[100005];
    long long r, m;
    if (scanf("%100000s %lld %lld", block, &r, &m) != 3) return 0;
    printf("%lld\n", bin_number(block, r, m));
    return 0;
}
