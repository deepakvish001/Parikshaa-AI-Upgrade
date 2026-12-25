#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_steps(long long n) {
    int steps = 0;
    while (n > 1) {
        if (n % 2 == 0) n /= 2;
        else if (n == 3 || n % 4 == 1) n -= 1;
        else n += 1;
        steps++;
    }
    return steps;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    for (int i = 0; i < t; i++) {
        long long n;
        if (scanf("%lld", &n) != 1) return 0;
        printf("%d%c", fewest_steps(n), i + 1 < t ? ' ' : '\n');
    }
    return 0;
}
