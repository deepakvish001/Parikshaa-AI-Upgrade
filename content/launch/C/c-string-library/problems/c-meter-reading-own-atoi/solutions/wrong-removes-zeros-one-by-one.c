#include <ctype.h>
#include <limits.h>
#include <stdio.h>
#include <string.h>

int read_meter(const char *s, long long lo, long long hi, long long *value) {
    while (*s == ' ') s++;
    int neg = *s == '-';
    if (*s == '+' || *s == '-') s++;
    if (!isdigit((unsigned char)*s)) return 1;
    static char t[400100];
    strcpy(t, s);
    while (t[0] == '0' && t[1] == '0') memmove(t, t + 1, strlen(t));
    s = t;
    unsigned long long limit = (unsigned long long)LLONG_MAX + (neg ? 1u : 0u);
    unsigned long long mag = 0;
    int big = 0;
    for (; isdigit((unsigned char)*s); s++) {
        unsigned long long d = (unsigned long long)(*s - '0');
        if (!big && mag > (limit - d) / 10) big = 1;
        if (!big) mag = mag * 10 + d;
    }
    while (*s == ' ') s++;
    if (*s != '\0') return 1;
    if (big) return 2;
    long long v = !neg ? (long long)mag : mag == 0 ? 0 : -(long long)(mag - 1) - 1;
    if (v < lo || v > hi) return 2;
    *value = v;
    return 0;
}

static char text[400100];

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long lo, hi;
        if (scanf("%lld %lld ", &lo, &hi) != 2) break;
        if (!fgets(text, sizeof text, stdin)) break;
        text[strcspn(text, "\r\n")] = '\0';
        size_t n = strlen(text);
        if (n < 2) break;
        text[n - 1] = '\0';
        long long value = -424242;
        int status = read_meter(text + 1, lo, hi, &value);
        if (status == 0) printf("OK %lld\n", value);
        else if (status == 1) printf("BAD\n");
        else if (status == 2) printf("RANGE\n");
        else printf("status %d\n", status);
    }
    return 0;
}
