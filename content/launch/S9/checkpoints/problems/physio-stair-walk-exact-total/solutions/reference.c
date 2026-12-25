#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Writes into walk a walk of n minutes with effort s, or "NO". */
void stair_walk(int n, long long s, char* walk) {
    long long m = n / 2;
    if (n % 2 == 1 || s < m || s > m * m || (s - m) % 2 == 1) {
        strcpy(walk, "NO");
        return;
    }
    long long extra = (s - m) / 2;
    memset(walk, 'D', n);
    walk[n] = '\0';
    for (long long k = 0; k < m; k++) {
        long long early = k < extra ? k : extra;
        extra -= early;
        walk[2 * k - early] = 'U';
    }
}

int main(void) {
    int q;
    static char walk[100005];
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        int n;
        long long s;
        if (scanf("%d %lld", &n, &s) != 2) return 0;
        stair_walk(n, s, walk);
        puts(walk);
    }
    return 0;
}
