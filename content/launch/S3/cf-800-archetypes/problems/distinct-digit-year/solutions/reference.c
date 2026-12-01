#include <stdio.h>

/* Walk down from y - 1 (stop at 1) and up from y + 1 (ends by 9012). */
static int distinct_digits(int v) {
    int seen[10] = {0};
    while (v > 0) {
        int d = v % 10;
        if (seen[d]) return 0;
        seen[d] = 1;
        v /= 10;
    }
    return 1;
}

static char out[16 * 10000 + 16];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    while (t--) {
        int y;
        if (scanf("%d", &y) != 1) return 0;
        int p = y - 1;
        while (p >= 1 && !distinct_digits(p)) p--;
        int q = y + 1;
        while (!distinct_digits(q)) q++;
        len += sprintf(out + len, "%d %d\n", p >= 1 ? p : -1, q);
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
