#include <stdio.h>
#include <stdlib.h>

/* Lowest and highest point of the running change; start = -lowest, peak = start + highest. */
static char s[200005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    char *out = malloc((size_t)t * 24 + 1);
    size_t pos = 0;
    for (int tc = 0; tc < t; tc++) {
        int n;
        if (scanf("%d %200004s", &n, s) != 2) return 0;
        int cur = 0, low = 0, high = 0;
        for (int i = 0; i < n; i++) {
            cur += s[i] == '+' ? 1 : -1;
            if (cur < low) low = cur;
            if (cur > high) high = cur;
        }
        pos += sprintf(out + pos, "%d %d\n", -low, -low + high);
    }
    fwrite(out, 1, pos, stdout);
    free(out);
    return 0;
}
