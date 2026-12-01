#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static char buf[900000];
static char out[1000000];

int main(void) {
    size_t total = fread(buf, 1, sizeof(buf) - 1, stdin);
    buf[total] = '\0';
    char *p = buf;
    int n = (int)strtol(p, &p, 10);
    while (*p && *p != '\n') p++;
    if (*p == '\n') p++;
    size_t len = 0;
    for (int t = 0; t < n; t++) {
        /* the line runs from p up to the next '\n' (or the end of the input) */
        while (*p == ' ') p++;
        long long sign = 1;
        if (*p == '+' || *p == '-') {
            if (*p == '-') sign = -1;
            p++;
        }
        long long value = 0;
        while (*p >= '0' && *p <= '9') {
            value = value * 10 + (*p - '0');
            if (value > 2147483648LL) break;
            p++;
        }
        long long ans = sign * value;
        if (ans > 2147483647LL) ans = 2147483647LL;
        if (ans < -2147483648LL) ans = -2147483648LL;
        len += (size_t)sprintf(out + len, "%lld\n", ans);
        while (*p && *p != '\n') p++;
        if (*p == '\n') p++;
    }
    fwrite(out, 1, len, stdout);
    return 0;
}
