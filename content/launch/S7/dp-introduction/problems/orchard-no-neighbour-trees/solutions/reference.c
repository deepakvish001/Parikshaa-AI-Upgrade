#include <stdio.h>
#include <stdlib.h>
#include <string.h>

long long best_pick(const long long* ripe, int n) {
    long long before = 0, last = 0;
    for (int i = 0; i < n; i++) {
        long long now = before + ripe[i] > last ? before + ripe[i] : last;
        before = last;
        last = now;
    }
    return last;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    long long* ripe = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &ripe[i]);
    printf("%lld\n", best_pick(ripe, n));
    free(ripe);
    return 0;
}
