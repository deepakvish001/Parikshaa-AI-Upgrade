#include <stdio.h>
#include <stdlib.h>

/* Count the R caps; the answer is |r - g| / 2, or -1 when n is odd. */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 12 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d %200000s", &n, s) != 2) return 0;
        int r = 0;
        for (int i = 0; i < n; i++)
            if (s[i] == 'R') r++;
        int g = n - r;
        if (n % 2 == 1) pos += sprintf(out + pos, "-1\n");
        else pos += sprintf(out + pos, "%d\n", abs(r - g) / 2);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
