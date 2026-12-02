#include <stdio.h>

static char buf[1 << 21];
static long long a[100001];

int main(void) {
    const long long CAP = 1000000000LL;
    int t;
    if (scanf("%d", &t) != 1) return 0;
    int len = 0;
    for (int c = 1; c <= t; c++) {
        long long n, s;
        scanf("%lld %lld", &n, &s);
        /* The smallest total uses 1..n; the largest uses the n numbers just below the cap. */
        long long low = n * (n + 1) / 2;
        long long high = n * CAP - n * (n - 1) / 2;
        if (s < low || s > high) {
            len += sprintf(buf + len, "-1\n");
            continue;
        }
        /* Start from 1..n and push the extra into the top tickets, each up to CAP - (n - i). */
        for (int i = 1; i <= n; i++) a[i] = i;
        long long extra = s - low;
        for (long long i = n; extra > 0; i--) {
            long long room = CAP - (n - i) - a[i];
            long long add = extra < room ? extra : room;
            a[i] += add;
            extra -= add;
        }
        for (int i = 1; i <= n; i++) len += sprintf(buf + len, "%lld%c", a[i], i == n ? '\n' : ' ');
    }
    fwrite(buf, 1, len, stdout);
    return 0;
}
