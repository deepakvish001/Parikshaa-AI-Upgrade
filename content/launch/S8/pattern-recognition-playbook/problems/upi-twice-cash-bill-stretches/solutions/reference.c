#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number of neat stretches. */
long long ratio_stretches(int n, const char* modes) {
    /* the running total stays between -2n and n */
    long long* seen = (long long*)calloc(3 * (size_t)n + 1, sizeof(long long));
    long long pairs = 0, cards = 0, run = 0;
    int total = 2 * n;
    seen[total] = 1;
    for (int i = 0; i < n; i++) {
        if (modes[i] == 'K') {
            run++;
            cards += run;
        } else {
            run = 0;
            total += modes[i] == 'U' ? 1 : -2;
        }
        pairs += seen[total];
        seen[total]++;
    }
    free(seen);
    return pairs - cards;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char* modes = (char*)malloc(n + 1);
    scanf("%s", modes);
    printf("%lld\n", ratio_stretches(n, modes));
    free(modes);
    return 0;
}
