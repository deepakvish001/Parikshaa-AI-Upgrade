#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns a / b as a decimal string in memory the caller frees. b is not 0. */
char* to_decimal(long long a, long long b) {
    int negative = a != 0 && (a < 0) != (b < 0);
    a = llabs(a);
    b = llabs(b);
    char* out = (char*)malloc((size_t)b + 64);
    int used = sprintf(out, "%s%lld", negative ? "-" : "", a / b);
    long long rest = a % b;
    if (rest == 0) return out;
    out[used++] = '.';
    int* seen = (int*)malloc((size_t)b * sizeof(int));
    for (long long i = 0; i < b; i++) seen[i] = -1;
    while (rest != 0 && seen[rest] < 0) {
        seen[rest] = used;
        rest *= 10;
        out[used++] = (char)('0' + rest / b);
        rest %= b;
    }
    if (rest != 0) {
        int start = seen[rest];
        memmove(out + start + 1, out + start, (size_t)(used - start));
        out[start] = '(';
        used++;
        out[used++] = ')';
    }
    out[used] = '\0';
    free(seen);
    return out;
}

int main(void) {
    long long a, b;
    if (scanf("%lld %lld", &a, &b) != 2) return 0;
    char* out = to_decimal(a, b);
    puts(out);
    free(out);
    return 0;
}
