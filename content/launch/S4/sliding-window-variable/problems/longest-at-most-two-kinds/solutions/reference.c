#include <stdio.h>

static int t[200000];

/* C has no hash map, so this keeps the window's (at most 3) types in small arrays. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &t[i]);
    int type[3], cnt[3], kinds = 0;
    int best = 0, l = 0;
    for (int r = 0; r < n; r++) {
        int j = 0;
        while (j < kinds && type[j] != t[r]) j++;
        if (j == kinds) { type[kinds] = t[r]; cnt[kinds] = 0; kinds++; }
        cnt[j]++;
        while (kinds > 2) { /* 3 types: the leftmost tree leaves */
            int x = t[l], m = 0;
            while (type[m] != x) m++;
            if (--cnt[m] == 0) { /* erase slot m by moving the last slot into it */
                type[m] = type[kinds - 1];
                cnt[m] = cnt[kinds - 1];
                kinds--;
            }
            l++;
        }
        if (r - l + 1 > best) best = r - l + 1;
    }
    printf("%d\n", best);
    return 0;
}
