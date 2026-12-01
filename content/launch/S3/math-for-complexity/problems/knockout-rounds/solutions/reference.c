#include <stdio.h>

/* Each round, n players become (n + 1) / 2: the winners plus the bye. */
int rounds_needed(long long n) {
    int rounds = 0;
    while (n > 1) {
        n = (n + 1) / 2;
        rounds++;
    }
    return rounds;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%d %lld\n", rounds_needed(n), n - 1);
    }
    return 0;
}
