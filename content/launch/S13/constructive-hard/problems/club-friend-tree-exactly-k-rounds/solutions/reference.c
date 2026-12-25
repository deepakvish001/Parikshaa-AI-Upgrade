#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* the sum of the quotients, or a large number if x and y share a factor */
static long long members(long long x, long long y) {
    long long total = 0;
    while (y) {
        total += x / y;
        long long r = x % y;
        x = y;
        y = r;
    }
    return x == 1 ? total : 1000000000000000000LL;
}

/* Friend pair i (from 0) joins u[i] and v[i]. Returns the number of members, at most 110. */
int friend_tree(long long k, int* u, int* v) {
    long long middle = (long long)(k / 1.618033988749895), step = 0, y, x = k;
    if (middle < 1) middle = 1;
    while (1) {
        y = middle + step;
        if (y >= 1 && y <= k && members(k, y) <= 110) break;
        step = step > 0 ? -step : 1 - step;
    }
    int moves[120], size = 0, root = 1, n = 1;
    while (x > 1) {
        long long rest = x - y;
        moves[size++] = rest < y;
        if (rest >= y) {
            x = rest;
        } else {
            x = y;
            y = rest;
        }
    }
    while (size--) {
        n++;
        u[n - 2] = root;
        v[n - 2] = n;
        if (moves[size]) root = n;
    }
    return n;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long k;
        int u[120], v[120];
        scanf("%lld", &k);
        int n = friend_tree(k, u, v);
        printf("%d\n", n);
        for (int i = 0; i + 1 < n; i++) printf("%d %d\n", u[i], v[i]);
    }
    return 0;
}
