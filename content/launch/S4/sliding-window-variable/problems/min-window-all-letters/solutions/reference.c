#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char t[200005], p[200005];

int main(void) {
    if (scanf("%200000s %200000s", t, p) != 2) return 0;
    int n = (int)strlen(t), m = (int)strlen(p);
    /* need[x] = how many more copies of letter x the window still needs (below 0: extra copies) */
    int need[128] = {0};
    for (int i = 0; i < m; i++) need[(int)p[i]]++;
    int missing = m, bestLen = n + 1, bestL = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int x = t[r];
        if (need[x] > 0) missing--;
        need[x]--;
        while (missing == 0) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestL = l;
            }
            int y = t[l];
            need[y]++;
            if (need[y] > 0) missing++;
            l++;
        }
    }
    if (bestLen > n) {
        puts("NONE");
    } else {
        fwrite(t + bestL, 1, (size_t)bestLen, stdout);
        putchar('\n');
    }
    return 0;
}
