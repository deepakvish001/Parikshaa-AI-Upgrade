#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the fewest sheets that spell target, or -1. */
int min_sheets(const char* target, int n, char sheets[][11]) {
    int m = (int)strlen(target);
    int full = (1 << m) - 1, far = m + 1;
    int letters[30][26] = {{0}};
    for (int s = 0; s < n; s++)
        for (int j = 0; sheets[s][j]; j++) letters[s][sheets[s][j] - 'a']++;
    int* best = (int*)malloc((full + 1) * sizeof(int));
    for (int mask = 0; mask <= full; mask++) best[mask] = far;
    best[0] = 0;
    for (int mask = 0; mask < full; mask++) {
        if (best[mask] >= far) continue;
        int first = __builtin_ctz(~mask);
        for (int s = 0; s < n; s++) {
            if (letters[s][target[first] - 'a'] == 0) continue;
            int left[26];
            memcpy(left, letters[s], sizeof(left));
            int after = mask;
            for (int i = first; i < m; i++) {
                int c = target[i] - 'a';
                if (!(after >> i & 1) && left[c] > 0) {
                    after |= 1 << i;
                    left[c]--;
                }
            }
            if (best[mask] + 1 < best[after]) best[after] = best[mask] + 1;
        }
    }
    int answer = best[full] < far ? best[full] : -1;
    free(best);
    return answer;
}

int main(void) {
    char target[16];
    char sheets[30][11];
    int n;
    if (scanf("%15s %d", target, &n) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%10s", sheets[i]);
    printf("%d\n", min_sheets(target, n, sheets));
    return 0;
}
