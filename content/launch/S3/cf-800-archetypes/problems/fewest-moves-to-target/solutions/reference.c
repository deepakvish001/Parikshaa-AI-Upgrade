#include <stdio.h>
#include <string.h>

/* b - a reaches 4 * 10^9, so every value is a long long. */
static char out[16 * 10000 + 16];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    for (int i = 0; i < t; i++) {
        long long a, b, ans;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        long long d = b - a;
        if (d == 0) ans = 0;
        else if (d > 0) ans = (d % 2 != 0) ? 1 : 2;
        else if (d % 2 == 0) ans = -d / 2;
        else ans = 1 + (-d + 1) / 2;
        len += sprintf(out + len, "%lld\n", ans);
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
