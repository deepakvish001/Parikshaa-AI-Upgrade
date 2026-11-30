#include <stdio.h>

/* n can be 10^18, so it must be long long. At most 2 * 60 moves for any n below 2^60. */
int count_moves(long long n) {
    int steps = 0;
    while (n > 1) {
        steps++;
        if (n % 2 == 0) n /= 2;
        else n -= 1;
    }
    return steps;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    static char buf[1 << 17];
    int len = 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        len += sprintf(buf + len, "%d\n", count_moves(n));
    }
    fputs(buf, stdout);
    return 0;
}
