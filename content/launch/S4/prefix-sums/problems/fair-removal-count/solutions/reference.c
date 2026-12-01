#include <stdio.h>
#include <stdlib.h>

static char in[1 << 20];
static size_t inlen, inpos;

static long long next_num(void) {
    while (inpos < inlen && (in[inpos] < '0' || in[inpos] > '9')) inpos++;
    long long x = 0;
    while (inpos < inlen && in[inpos] >= '0' && in[inpos] <= '9') x = x * 10 + (in[inpos++] - '0');
    return x;
}

int main(void) {
    inlen = fread(in, 1, sizeof(in), stdin);
    int n = (int)next_num();
    /* odd[i] = weight on odd places among boxes 1..i, even[i] = the same for even places. */
    long long *odd = calloc((size_t)n + 1, sizeof(long long));
    long long *even = calloc((size_t)n + 1, sizeof(long long));
    for (int i = 1; i <= n; i++) {
        long long x = next_num();
        odd[i] = odd[i - 1] + (i % 2 == 1 ? x : 0);
        even[i] = even[i - 1] + (i % 2 == 0 ? x : 0);
    }
    int count = 0;
    for (int i = 1; i <= n; i++) {
        long long new_odd = odd[i - 1] + (even[n] - even[i]);
        long long new_even = even[i - 1] + (odd[n] - odd[i]);
        if (new_odd == new_even) count++;
    }
    printf("%d\n", count);
    return 0;
}
