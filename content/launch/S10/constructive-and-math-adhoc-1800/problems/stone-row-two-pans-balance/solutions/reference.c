#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Fill side (n letters L or R, then 0) and return the difference. */
long long split_stones(int n, long long s, char* side) {
    long long total = n * s + (long long)n * (n - 1) / 2;
    long long k = n / 2;
    long long low = k * s + k * (k - 1) / 2;
    long long goal = low + k * (n - k);
    if (total / 2 < goal) goal = total / 2;
    long long full = (goal - low) / (n - k), rest = (goal - low) % (n - k);
    for (int i = 0; i < n; i++) side[i] = 'R';
    side[n] = 0;
    for (long long i = 0; i < k; i++) {
        long long move = 0;
        if (i >= k - full) move = n - k;
        else if (i == k - full - 1) move = rest;
        side[i + move] = 'L';
    }
    return total - 2 * goal;
}

int main(void) {
    int n;
    long long s;
    if (scanf("%d %lld", &n, &s) != 2) return 0;
    char* side = (char*)malloc(n + 1);
    long long diff = split_stones(n, s, side);
    printf("%lld\n%s\n", diff, side);
    free(side);
    return 0;
}
