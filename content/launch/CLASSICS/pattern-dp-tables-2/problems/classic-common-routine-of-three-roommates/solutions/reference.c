#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the length of the longest subsequence that a, b and c all share. */
int common_routine(const char* a, const char* b, const char* c) {
    static int now[151][151], old[151][151];
    int n = strlen(a), p = strlen(b), q = strlen(c);
    memset(now, 0, sizeof(now));
    for (int i = 0; i < n; i++) {
        memcpy(old, now, sizeof(now));
        for (int j = 0; j < p; j++) {
            for (int k = 0; k < q; k++) {
                if (a[i] == b[j] && a[i] == c[k]) {
                    now[j + 1][k + 1] = old[j][k] + 1;
                } else {
                    int best = old[j + 1][k + 1];
                    if (now[j][k + 1] > best) best = now[j][k + 1];
                    if (now[j + 1][k] > best) best = now[j + 1][k];
                    now[j + 1][k + 1] = best;
                }
            }
        }
    }
    return now[p][q];
}

int main(void) {
    char a[152], b[152], c[152];
    if (scanf("%151s %151s %151s", a, b, c) != 3) return 0;
    printf("%d\n", common_routine(a, b, c));
    return 0;
}
