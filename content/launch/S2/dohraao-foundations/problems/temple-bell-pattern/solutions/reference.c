#include <stdio.h>

static char buf[1 << 20];
static int len = 0;

static void put_number(int x) {
    char tmp[12];
    int k = 0;
    do {
        tmp[k++] = (char)('0' + x % 10);
        x /= 10;
    } while (x > 0);
    while (k > 0) buf[len++] = tmp[--k];
}

/* Bell k on the way down, the smaller bells, then bell k again on the way up. */
static void ring(int k) {
    if (k == 1) {
        put_number(1);
        return;
    }
    put_number(k);
    buf[len++] = ' ';
    ring(k - 1);
    buf[len++] = ' ';
    put_number(k);
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        ring(n);
        buf[len++] = '\n';
    }
    fwrite(buf, 1, len, stdout);
    return 0;
}
