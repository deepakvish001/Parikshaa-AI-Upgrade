#include <stdio.h>

static char s[800005];

/* Return the fewest repaints that turn s (n lights, '0' red, '1' green) into 0...01...1. */
int solve(int n, const char *s) {
    /* TODO */
    return 0;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d %800000s", &n, s);
        printf("%d\n", solve(n, s));
    }
    return 0;
}
