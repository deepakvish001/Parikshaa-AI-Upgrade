#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int best_score(const char* a, const char* b, int k) {
    static int best[1005], end[1005];
    int n = strlen(a), m = strlen(b);
    for (int i = 0; i < n; i++) {
        int oldBest = 0, oldEnd = 0;
        for (int j = 1; j <= m; j++) {
            int upBest = best[j], upEnd = end[j];
            int top = upBest > best[j - 1] ? upBest : best[j - 1];
            end[j] = 0;
            if (a[i] == b[j - 1]) {
                int here = oldBest + 1;
                if (oldEnd && oldEnd + 1 + k > here) here = oldEnd + 1 + k;
                end[j] = here;
                if (here > top) top = here;
            }
            best[j] = top;
            oldBest = upBest;
            oldEnd = upEnd;
        }
    }
    return best[m];
}

int main(void) {
    static char a[1005], b[1005];
    int k;
    if (scanf("%1000s %1000s %d", a, b, &k) != 3) return 0;
    printf("%d\n", best_score(a, b, k));
    return 0;
}
