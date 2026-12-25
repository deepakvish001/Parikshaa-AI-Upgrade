#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int lace_ways(int n) {
    long long before = 1, last = 1;
    for (int length = 2; length <= n; length++) {
        long long now = (before + last) % 1000000007;
        before = last;
        last = now;
    }
    return (int)last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    printf("%d\n", lace_ways(n));
    return 0;
}
