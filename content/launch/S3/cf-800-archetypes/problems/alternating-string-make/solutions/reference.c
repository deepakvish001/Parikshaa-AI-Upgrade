#include <stdio.h>
#include <stdlib.h>

/* |x - y| <= 1: alternate, starting with the letter that has more copies. */
static char out[1 << 20];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    while (t--) {
        int x, y;
        if (scanf("%d %d", &x, &y) != 2) return 0;
        if (abs(x - y) > 1) {
            len += sprintf(out + len, "NO\n");
            continue;
        }
        char first = x >= y ? 'a' : 'b', second = x >= y ? 'b' : 'a';
        len += sprintf(out + len, "YES\n");
        for (int i = 0; i < x + y; i++) out[len++] = (i % 2 == 0) ? first : second;
        out[len++] = '\n';
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
