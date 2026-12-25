#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* s holds only 'O' and 'I'. Return the number of believable blocks. */
long long clean_stretches(const char* s) {
    int n = strlen(s);
    int level = n + 3;
    long long* strict = (long long*)calloc(2 * n + 8, sizeof(long long));
    long long* loose = (long long*)calloc(2 * n + 8, sizeof(long long));
    strict[level] = loose[level] = 1;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        level += s[i] == 'O' ? 1 : -1;
        strict[level + 1] = 0;
        loose[level + 3] = 0;
        total += strict[level] + strict[level - 2] + loose[level + 2];
        strict[level]++;
        loose[level]++;
    }
    free(strict);
    free(loose);
    return total;
}

int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    printf("%lld\n", clean_stretches(s));
    return 0;
}
