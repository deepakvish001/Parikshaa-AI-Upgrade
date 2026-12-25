#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* place i is at (x[i], y[i]). Writes the three counts into groups. */
void sort_places(int n, long long d, const long long* x, const long long* y, int* groups) {
    groups[0] = groups[1] = groups[2] = 0;
    for (int i = 0; i < n; i++) {
        long long walk = llabs(x[i]) + llabs(y[i]);
        long long square = x[i] * x[i] + y[i] * y[i];
        int group = walk <= d ? 0 : square <= d * d ? 1 : 2;
        groups[group]++;
    }
}

int main(void) {
    int n;
    long long d;
    if (scanf("%d %lld", &n, &d) != 2) return 0;
    long long* x = (long long*)malloc(n * sizeof(long long));
    long long* y = (long long*)malloc(n * sizeof(long long));
    for (int i = 0; i < n; i++) scanf("%lld %lld", &x[i], &y[i]);
    int groups[3];
    sort_places(n, d, x, y, groups);
    printf("%d %d %d\n", groups[0], groups[1], groups[2]);
    free(x);
    free(y);
    return 0;
}
