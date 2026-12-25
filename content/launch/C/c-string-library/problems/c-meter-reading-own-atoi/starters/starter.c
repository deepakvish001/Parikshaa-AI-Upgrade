#include <ctype.h>
#include <limits.h>
#include <stdio.h>
#include <string.h>

// Write read_meter here.
int read_meter(const char *s, long long lo, long long hi, long long *value) {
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
