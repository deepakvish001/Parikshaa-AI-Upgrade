#include <stdio.h>
#include <stdlib.h>

/* Walk from flag 1; repaint a flag that matches its left neighbour ('*'). */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 12 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d %200004s", &n, s) != 2) return 0;
        int changes = 0;
        for (int i = 1; i < n; i++) {
            if (s[i] == s[i - 1]) {
                s[i] = '*';
                changes++;
            }
        }
        pos += sprintf(out + pos, "%d\n", changes);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
