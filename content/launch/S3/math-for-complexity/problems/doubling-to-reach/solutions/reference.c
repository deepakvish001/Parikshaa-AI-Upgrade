#include <stdio.h>
#include <stdlib.h>

/* Double a until it reaches b; 2a < 2 * 10^18 fits in long long. */
int years_needed(long long a, long long b) {
    int k = 0;
    while (a < b) {
        a = a * 2;
        k = k + 1;
    }
    return k;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 1);
    size_t len = 0;
    for (int i = 0; i < t; i++) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) break;
        len += (size_t)sprintf(out + len, "%d\n", years_needed(a, b));
    }
    fwrite(out, 1, len, stdout);
    free(out);
    return 0;
}
