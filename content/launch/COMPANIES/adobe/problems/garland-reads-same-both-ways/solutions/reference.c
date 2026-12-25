#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the fewest beads to pull out, or -1. */
int fewest_pulls(const char* s) {
    int n = (int)strlen(s);
    int* g = (int*)calloc((size_t)n * n, sizeof(int));
    for (int l = n - 1; l >= 0; l--) {
        g[l * n + l] = 1;
        for (int r = l + 1; r < n; r++) {
            if (s[l] != s[r]) continue;
            int best = r - l <= 2 ? 2 : 0;
            for (int i = l + 1; i <= l + 2; i++)
                for (int j = r - 2; j <= r - 1; j++)
                    if (i <= j && g[i * n + j] && g[i * n + j] + 2 > best) best = g[i * n + j] + 2;
            g[l * n + r] = best;
        }
    }
    int kept = 0;
    for (int l = 0; l <= 1; l++)
        for (int r = n - 2; r <= n - 1; r++)
            if (r >= 0 && l <= r && g[l * n + r] > kept) kept = g[l * n + r];
    free(g);
    return kept ? n - kept : -1;
}

int main(void) {
    static char s[2100];
    if (scanf("%2050s", s) != 1) return 0;
    printf("%d\n", fewest_pulls(s));
    return 0;
}
