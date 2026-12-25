#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* n players, the champion starts at seat p. Returns her number of matches. */
int matches_played(long long n, long long p) {
    int played = 0;
    while (n > 1) {
        if (p != n || n % 2 == 0) played++;
        p = (p + 1) / 2;
        n = (n + 1) / 2;
    }
    return played;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n, p;
        scanf("%lld %lld", &n, &p);
        printf("%d\n", matches_played(n, p));
    }
    return 0;
}
