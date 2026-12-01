#include <stdio.h>
#include <stdlib.h>

/* diff = tickets of A minus tickets of B; a tie keeps the old leader. */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 8 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d %200000s", &n, s) != 2) return 0;
        int diff = 0, changes = 0;
        char leader = '-';
        for (int i = 0; i < n; i++) {
            diff += (s[i] == 'A') ? 1 : -1;
            if (diff == 0) continue;
            char ahead = diff > 0 ? 'A' : 'B';
            if (leader != '-' && ahead != leader) changes++;
            leader = ahead;
        }
        pos += sprintf(out + pos, "%d\n", changes);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
