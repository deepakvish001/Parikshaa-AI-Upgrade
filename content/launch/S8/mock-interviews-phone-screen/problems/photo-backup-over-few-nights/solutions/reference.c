#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* size is in recording order; at most L videos a night, d nights. Return the cap or -1. */
long long smallest_cap(int n, int d, int L, const int* size) {
    if (n > (long long)d * L) return -1;
    long long low = 0, high = 0;
    for (int i = 0; i < n; i++) {
        if (size[i] > low) low = size[i];
        high += size[i];
    }
    while (low < high) {
        long long cap = (low + high) / 2, used = 0;
        int nights = 1, files = 0;
        for (int i = 0; i < n; i++) {
            if (used + size[i] > cap || files == L) {
                nights++;
                used = 0;
                files = 0;
            }
            used += size[i];
            files++;
        }
        if (nights <= d) high = cap;
        else low = cap + 1;
    }
    return low;
}

int main(void) {
    int n, d, L;
    if (scanf("%d %d %d", &n, &d, &L) != 3) return 0;
    int* size = (int*)malloc(n * sizeof(int));
    for (int i = 0; i < n; i++) scanf("%d", &size[i]);
    printf("%lld\n", smallest_cap(n, d, L, size));
    free(size);
    return 0;
}
