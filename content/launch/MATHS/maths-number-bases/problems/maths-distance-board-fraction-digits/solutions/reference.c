#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char* DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/* Write p/q in base b into out, with exactly k digits after the point, not rounded. */
void board_text(long long p, long long q, int b, int k, char* out) {
    long long whole = p / q;
    char back[64];
    int n = 0, len = 0;
    do {
        back[n++] = DIGITS[whole % b];
        whole /= b;
    } while (whole > 0);
    while (n > 0) out[len++] = back[--n];
    out[len++] = '.';
    long long r = p % q;
    for (int i = 0; i < k; i++) {
        r *= b;
        out[len++] = DIGITS[r / q];
        r %= q;
    }
    out[len] = 0;
}

int main(void) {
    long long p, q;
    int b, k;
    if (scanf("%lld %lld %d %d", &p, &q, &b, &k) != 4) return 0;
    char* out = (char*)malloc(k + 70);
    board_text(p, q, b, k, out);
    puts(out);
    free(out);
    return 0;
}
