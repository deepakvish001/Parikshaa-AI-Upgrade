#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Smallest total time to make s balanced, or -1. The answer can reach 4 * 10^14: long long. */
long long min_redraw_time(const char *s, int n, long long a, long long b) {
    if (n % 2 == 1) return -1;
    long long waiting = 0, lonely = 0; /* the stack of '(' needs only its size */
    for (int i = 0; i < n; i++) {
        if (s[i] == '(') waiting++;
        else if (waiting > 0) waiting--;
        else lonely++;
    }
    return b * ((lonely + 1) / 2) + a * ((waiting + 1) / 2);
}

static char buf[800005];

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long a, b;
        scanf("%lld %lld %800000s", &a, &b, buf);
        printf("%lld\n", min_redraw_time(buf, (int)strlen(buf), a, b));
    }
    return 0;
}
