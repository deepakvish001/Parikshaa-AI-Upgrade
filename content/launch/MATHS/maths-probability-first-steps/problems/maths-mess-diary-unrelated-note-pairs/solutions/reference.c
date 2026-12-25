#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* days[d][i] is '1' if note i was yes on day d. Return the number of independent pairs. */
int count_free_pairs(int n, int m, char days[][24]) {
    long long cnt[24] = {0};
    for (int d = 0; d < n; d++)
        for (int i = 0; i < m; i++) cnt[i] += days[d][i] == '1';
    int pairs = 0;
    for (int i = 0; i < m; i++) {
        for (int j = i + 1; j < m; j++) {
            long long both = 0;
            for (int d = 0; d < n; d++) both += days[d][i] == '1' && days[d][j] == '1';
            if (both * n == cnt[i] * cnt[j]) pairs++;
        }
    }
    return pairs;
}

int main(void) {
    static char days[5005][24];
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int d = 0; d < n; d++) scanf("%23s", days[d]);
    printf("%d\n", count_free_pairs(n, m, days));
    return 0;
}
