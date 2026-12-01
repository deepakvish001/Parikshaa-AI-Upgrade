#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    char *s = malloc((size_t)n + 2);
    scanf("%s", s);
    int bestLen = 0, bestStart = 0;
    for (int c = 0; c < 2 * n - 1; c++) {
        int lo = c / 2, hi = lo + c % 2;   /* a letter centre (lo == hi) or a gap centre */
        int k = 0;
        while (lo - k >= 0 && hi + k < n && s[lo - k] == s[hi + k]) k++;
        int length = (lo == hi) ? 2 * k - 1 : 2 * k;
        if (length > bestLen) { bestLen = length; bestStart = lo - k + 1; }
    }
    printf("%d\n%.*s\n", bestLen, bestLen, s + bestStart);
    free(s);
    return 0;
}
