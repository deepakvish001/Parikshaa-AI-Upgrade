#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the motif length and writes the 1-based start of the middle copy (0 and 0 if none). */
int best_motif(const char* s, int* middle) {
    int n = strlen(s);
    int* z = (int*)calloc(n, sizeof(int));
    for (int i = 1, left = 0, right = 0; i < n; i++) {
        int k = 0;
        if (i < right) k = right - i < z[i - left] ? right - i : z[i - left];
        while (i + k < n && s[k] == s[i + k]) k++;
        z[i] = k;
        if (i + k > right) { left = i; right = i + k; }
    }
    int low = n / 3 + 1, high = n / 3, widest = 0;
    *middle = 0;
    for (int len = n / 3; len >= 1; len--) {
        while (low > len) { low--; if (z[low] > widest) widest = z[low]; }
        while (high < n - 2 * len) { high++; if (z[high] > widest) widest = z[high]; }
        if (z[n - len] == len && widest >= len) {
            for (int start = len; start <= n - 2 * len; start++)
                if (z[start] >= len) { *middle = start + 1; free(z); return len; }
        }
    }
    free(z);
    return 0;
}
int main(void) {
    static char s[200005];
    if (scanf("%200000s", s) != 1) return 0;
    int middle;
    int len = best_motif(s, &middle);
    printf("%d %d\n", len, middle);
    return 0;
}
