#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* load[i]: letters in bag i. Returns the fewest moves, or -1. */
long long fewest_moves(const int* load, int n) {
    long long total = 0;
    for (int i = 0; i < n; i++) total += load[i];
    if (total % n != 0) return -1;
    long long target = total / n;
    long long running = 0;
    long long best = 0;
    for (int i = 0; i < n; i++) {
        long long extra = load[i] - target;
        running += extra;
        long long across = running < 0 ? -running : running;
        if (across > best) best = across;
        if (extra > best) best = extra;
    }
    return best;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int* load = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &load[i]);
    printf("%lld\n", fewest_moves(load, n));
    free(load);
    return 0;
}
