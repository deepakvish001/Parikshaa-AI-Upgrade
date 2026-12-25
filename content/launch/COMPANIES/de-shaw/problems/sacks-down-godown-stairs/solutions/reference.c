#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* a[i] is the number of sacks on step i. Returns the count and writes the lowest step and its sacks. */
int winning_moves(int n, int k, const long long* a, int* step, long long* sacks) {
    long long total = 0;
    for (int i = 0; i < n; i++) {
        if ((i / k) % 2 == 1) total ^= a[i];
    }
    int found = 0;
    for (int i = k; i < n; i++) {
        long long c;
        if ((i / k) % 2 == 1) c = a[i] - (a[i] ^ total);
        else c = (a[i - k] ^ total) - a[i - k];
        if (c > 0 && c <= a[i]) {
            found++;
            if (found == 1) { *step = i; *sacks = c; }
        }
    }
    return found;
}

int main(void) {
    int n, k;
    if (scanf("%d %d", &n, &k) != 2) return 0;
    long long* a = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld", &a[i]);
    int step = 0;
    long long sacks = 0;
    int found = winning_moves(n, k, a, &step, &sacks);
    if (found == 0) printf("0\n");
    else printf("%d %d %lld\n", found, step, sacks);
    free(a);
    return 0;
}
