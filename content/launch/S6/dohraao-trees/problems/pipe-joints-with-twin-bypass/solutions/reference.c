#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int fewest_pipes(long long a, long long b) {
    int pipes = 0;
    while (a != b) {
        if (a / 2 == b / 2) return pipes + 1;
        if (a > b) a /= 2;
        else b /= 2;
        pipes++;
    }
    return pipes;
}

int main(void) {
    int q;
    if (scanf("%d", &q) != 1) return 0;
    while (q--) {
        long long a, b;
        if (scanf("%lld %lld", &a, &b) != 2) return 0;
        printf("%d\n", fewest_pipes(a, b));
    }
    return 0;
}
