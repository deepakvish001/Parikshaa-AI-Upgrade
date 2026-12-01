#include <stdio.h>
#include <stdlib.h>

/* 1 seen-array sized for the largest n; values above n mean NO and are never stored.
   After each test only cells 1..n are cleared. */
static char seen[200001];
static int a[200000];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 4 + 1);
    size_t len = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d", &n) != 1) return 0;
        for (int i = 0; i < n; i++)
            if (scanf("%d", &a[i]) != 1) return 0;
        int ok = 1;
        for (int i = 0; i < n; i++) {
            int v = a[i];
            if (v > n || seen[v]) {
                ok = 0;
                break;
            }
            seen[v] = 1;
        }
        for (int v = 1; v <= n; v++) seen[v] = 0;
        const char *w = ok ? "YES\n" : "NO\n";
        while (*w) out[len++] = *w++;
    }
    out[len] = '\0';
    fputs(out, stdout);
    free(out);
    return 0;
}
