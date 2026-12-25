#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* A slip read as a number in base 8: a dot is 0, A to F are 1 to 6. */
static int slip_code(const char* slip, int k) {
    int code = 0;
    for (int i = 0; i < k; i++) code = code * 8 + (slip[i] == '.' ? 0 : slip[i] - 'A' + 1);
    return code;
}
long long extra_dish_pairs(int n, int k, char (*slips)[8]) {
    int* count = (int*)calloc(1 << 21, sizeof(int));
    for (int s = 0; s < n; s++) count[slip_code(slips[s], k)]++;
    long long total = 0;
    for (int s = 0; s < n; s++) {
        int code = slip_code(slips[s], k);
        for (int shift = 0; shift < 3 * k; shift += 3) {
            if ((code >> shift) & 7) total += count[code & ~(7 << shift)];
        }
    }
    free(count);
    return total;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    char (*slips)[8] = malloc((size_t)n * 8);
    for (int i = 0; i < n; i++) scanf("%7s", slips[i]);
    printf("%lld\n", extra_dish_pairs(n, k, slips));
    free(slips);
    return 0;
}
