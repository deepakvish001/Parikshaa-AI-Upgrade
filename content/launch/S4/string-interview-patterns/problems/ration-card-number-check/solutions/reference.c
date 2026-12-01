#include <stdio.h>
#include <string.h>

/* 1 when tok is a valid 32-bit integer written plainly, else 0. */
static int is_plain_int32(const char* tok) {
    int has_sign = tok[0] == '+' || tok[0] == '-';
    const char* d = tok + (has_sign ? 1 : 0);
    int len = (int)strlen(d);
    if (len == 0) return 0;
    for (int i = 0; i < len; i++)
        if (d[i] < '0' || d[i] > '9') return 0;
    if (d[0] == '0' && (len > 1 || has_sign)) return 0;
    if (len > 10) return 0; /* from here the value fits in long long */
    long long value = 0;
    for (int i = 0; i < len; i++) value = value * 10 + (d[i] - '0');
    long long limit = (tok[0] == '-') ? 2147483648LL : 2147483647LL;
    return value <= limit;
}

int main(void) {
    int t;
    static char tok[64];
    if (scanf("%d", &t) != 1) return 0;
    for (int k = 0; k < t; k++) {
        if (scanf("%63s", tok) != 1) break;
        puts(is_plain_int32(tok) ? "YES" : "NO");
    }
    return 0;
}
