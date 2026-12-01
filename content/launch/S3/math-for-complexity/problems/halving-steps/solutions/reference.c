#include <stdio.h>

/* n is up to 10^18, so it needs long long. At most 59 halvings per number. */
int halvings(long long n) {
    int steps = 0;
    while (n > 1) {
        n = n / 2;
        steps++;
    }
    return steps;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        scanf("%lld", &n);
        printf("%d\n", halvings(n));
    }
    return 0;
}
