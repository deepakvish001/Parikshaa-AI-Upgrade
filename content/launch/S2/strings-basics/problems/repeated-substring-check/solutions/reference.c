#include <stdio.h>
#include <string.h>

static char s[2005];

/* 1 if s is its first p characters written again and again, else 0. */
int repeats_with(const char *w, int n, int p) {
    for (int i = 0; i < n; i++) {
        if (w[i] != w[i % p]) return 0;
    }
    return 1;
}

/* Try every block length p that divides n, from the smallest. p = n always works. */
int smallest_block(const char *w) {
    int n = (int)strlen(w);
    for (int p = 1; p <= n; p++) {
        if (n % p == 0 && repeats_with(w, n, p)) return p;
    }
    return n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        scanf("%2004s", s);
        printf("%d\n", smallest_block(s));
    }
    return 0;
}
