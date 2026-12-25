#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* f[i] and b[i] are the two codes of lantern i. Returns the glow and writes the turns. */
int best_glow(int n, const int* f, const int* b, int* turns) {
    int glow = 0;
    for (int bit = 29; bit >= 0; bit--) {
        int want = glow | (1 << bit);
        int ok = 1;
        for (int i = 0; i < n && ok; i++) ok = (f[i] & want) == want || (b[i] & want) == want;
        if (ok) glow = want;
    }
    int count = 0;
    for (int i = 0; i < n; i++) count += (f[i] & glow) != glow;
    *turns = count;
    return glow;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* a = (int*)malloc(sizeof(int) * 2 * n);
    for (int i = 0; i < 2 * n; i++) scanf("%d", &a[i]);
    int turns;
    int glow = best_glow(n, a, a + n, &turns);
    printf("%d %d\n", glow, turns);
    free(a);
    return 0;
}
