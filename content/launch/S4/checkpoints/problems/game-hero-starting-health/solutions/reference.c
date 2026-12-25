#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Return the smallest starting health. */
long long start_health(long long goal, const long long* change, int n) {
    long long total = 0, lowest = 0;
    for (int i = 0; i < n; i++) {
        total += change[i];
        if (total < lowest) lowest = total;
    }
    long long a = 1 - lowest, b = goal - total;
    return a > b ? a : b;
}

int main(void) {
    int n;
    long long goal;
    if (scanf("%d %lld", &n, &goal) != 2) return 0;
    long long* change = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &change[i]);
    printf("%lld\n", start_health(goal, change, n));
    free(change);
    return 0;
}
