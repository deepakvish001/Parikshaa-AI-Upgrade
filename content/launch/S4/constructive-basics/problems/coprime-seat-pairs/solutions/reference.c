#include <stdio.h>

static char used[100005];

static int gcd_of(int a, int b) {
    while (b) { int r = a % b; a = b; b = r; }
    return a;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n, x, y;
        scanf("%d %d %d", &n, &x, &y);
        /* The friends' team must be coprime and made of 1 odd and 1 even token. */
        if (gcd_of(x, y) != 1 || (x + y) % 2 == 0) {
            puts("-1");
            continue;
        }
        int a = x < y ? x : y, b = x < y ? y : x;
        for (int v = 0; v <= 2 * n + 1; v++) used[v] = 0;
        used[x] = used[y] = 1;
        printf("%d %d\n", x, y);
        if (a % 2 == 0) {
            /* Token 1 is coprime to everything: team it with b + 1 to fix the 2 odd blocks. */
            used[1] = used[b + 1] = 1;
            printf("1 %d\n", b + 1);
        }
        int prev = 0;
        for (int v = 1; v <= 2 * n; v++) {
            if (used[v]) continue;
            if (prev == 0) {
                prev = v;
            } else {
                printf("%d %d\n", prev, v);
                prev = 0;
            }
        }
    }
    return 0;
}
