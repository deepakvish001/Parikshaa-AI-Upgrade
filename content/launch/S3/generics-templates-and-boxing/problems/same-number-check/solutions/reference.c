#include <stdio.h>

/* int holds every value: |a|, |b| <= 10^9 < 2^31 - 1. */
int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    static char out[4 * 40000 + 1];
    int len = 0;
    for (int i = 0; i < n; i++) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        const char *word = a == b ? "YES\n" : "NO\n";
        for (const char *p = word; *p; p++) out[len++] = *p;
    }
    out[len] = '\0';
    fputs(out, stdout);
    return 0;
}
