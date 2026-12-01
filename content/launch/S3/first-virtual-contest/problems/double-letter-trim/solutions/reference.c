#include <stdio.h>
#include <stdlib.h>

/* answer = n - (blocks of equal neighbours in the circle) */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d %200000s", &n, s) != 2) return 0;
        int runs = 1;
        for (int i = 1; i < n; i++)
            if (s[i] != s[i - 1]) runs++;
        if (runs > 1 && s[0] == s[n - 1]) runs--;
        pos += sprintf(out + pos, "%d\n", n - runs);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
