#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Returns the number (from 1) of the slowest pair and writes its rounds. */
int slowest_pair(int t, const long long* a, const long long* b, int* most_rounds) {
    int best = 0, most = -1;
    for (int i = 0; i < t; i++) {
        long long x = a[i] > b[i] ? a[i] : b[i];
        long long y = a[i] > b[i] ? b[i] : a[i];
        int rounds = 0;
        while (y != 0) {
            long long rest = x % y;
            x = y;
            y = rest;
            rounds++;
        }
        if (rounds > most) {
            most = rounds;
            best = i + 1;
        }
    }
    *most_rounds = most;
    return best;
}

int main(void) {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    long long* a = (long long*)malloc(t * sizeof(long long));
    long long* b = (long long*)malloc(t * sizeof(long long));
    for (int i = 0; i < t; i++) scanf("%lld %lld", &a[i], &b[i]);
    int rounds;
    int best = slowest_pair(t, a, b, &rounds);
    printf("%d %d\n", best, rounds);
    free(a);
    free(b);
    return 0;
}
